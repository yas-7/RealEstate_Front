import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const PriceHistoryChartPage = () => {
    const apiUrl = import.meta.env.VITE_API_URL;
    const location = useLocation();
    const { flatId, flatNumber } = location.state || {};

    const [pricesData, setPricesData] = useState([]);
    const [showTotalPrice, setShowTotalPrice] = useState(true);

    useEffect(() => {
        if (flatId) {
            fetchHistory();
        }
    }, [flatId]);

    const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString('ru-RU');

    const fetchHistory = async () => {
        try {
            const response = await axios.get(`${apiUrl}/history?flatId=${flatId}`);
            if (response.data.length > 0) {
                const formattedData = response.data.map((item) => ({
                    id: item.id,
                    createdAt: formatDate(item.createdAt),
                    priceTotal: item.priceTotal,
                    pricePerM2: item.pricePerM2
                }));

                setPricesData(formattedData.reverse());
            }
        } catch (err) {
            console.error('Ошибка загрузки истории:', err.message);
        }
    };

    if (!flatId) {
        return (
            <h3>
                Квартира не выбрана. Перейти к <Link to="/">таблице цен на квартиры</Link>
            </h3>
        );
    }

    const chartData = {
        labels: pricesData.map((d) => d.createdAt),
        datasets: [
            {
                label: showTotalPrice ? 'Общая стоимость' : 'Цена за м²',
                data: pricesData.map((d) => (showTotalPrice ? d.priceTotal : d.pricePerM2)),
                borderColor: showTotalPrice ? '#8884d8' : '#ffc658',
                backgroundColor: showTotalPrice ? '#8884d8' : '#ffc658',
                tension: 0.3,
                pointRadius: 3
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false
    };

    return (
        <div className="container">
            <div className="link-container">
                <Link to="/" className="link-style">
                    Вернуться назад
                </Link>
            </div>
            <h1>История изменения цен квартиры № {flatNumber}</h1>

            <div className="chart-container" style={{ height: '400px' }}>
                <Line data={chartData} options={chartOptions} />
            </div>

            <div className="toggle-container">
                <input
                    type="radio"
                    id="totalPriceRadio"
                    name="priceType"
                    checked={showTotalPrice}
                    onChange={() => setShowTotalPrice(true)}
                />
                <label htmlFor="totalPriceRadio">Общая стоимость</label>

                <input
                    type="radio"
                    id="perSquareMeterRadio"
                    name="priceType"
                    checked={!showTotalPrice}
                    onChange={() => setShowTotalPrice(false)}
                />
                <label htmlFor="perSquareMeterRadio">Цена за м²</label>
            </div>
        </div>
    );
};

export default PriceHistoryChartPage;
