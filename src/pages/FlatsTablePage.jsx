import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { sortOrder, sortField } from '../constant';

const FlatsTablePage = () => {
    const { ASC, DESC } = sortOrder;
    const { MODIFIED_AT, ACTUAL_PRICE_TOTAL, ACTUAL_PRICE_PER_M2 } = sortField;
    const apiUrl = import.meta.env.VITE_API_URL;

    const [flatsData, setFlatsData] = useState(null);
    const [sortProperty, setSortProperty] = useState(MODIFIED_AT);
    const [sortDirection, setSortDirection] = useState(DESC);
    const [pageNumber, setPageNumber] = useState(0);
    const [flatNumber, setFlatNumber] = useState('');
    const [building, setBuilding] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        fetchFlats();
    }, [sortProperty, sortDirection, pageNumber, flatNumber, building]);

    const fetchFlats = async () => {
        try {
            const response = await axios.get(`${apiUrl}/flats`, {
                params: {
                    page: pageNumber,
                    sortProperty,
                    sortDirection,
                    ...(flatNumber && { flatNumber }),
                    ...(building && { building })
                }
            });
            setFlatsData(response.data);
        } catch (err) {
            console.error('Ошибка загрузки данных:', err.message);
        }
    };

    const handleSortChange = (property) => {
        if (sortProperty === property) {
            setSortDirection(sortDirection === ASC ? DESC : ASC);
        } else {
            setSortProperty(property);
            setSortDirection(ASC);
        }
        setPageNumber(0);
    };

    const handleFlatNumberBlur = (e) => {
        setFlatNumber(e.target.value);
        setPageNumber(0);
    };

    const handleFlatNumberKeyDown = (e) => {
        if (event.key === 'Enter') {
            setFlatNumber(e.target.value);
            setPageNumber(0);
        }
    };

    const handleBuildingBlur = (e) => {
        setBuilding(e.target.value);
        setPageNumber(0);
    };

    const handleBuildingKeyDown = (e) => {
        if (event.key === 'Enter') {
            setBuilding(e.target.value);
            setPageNumber(0);
        }
    };

    if (!flatsData) {
        return null;
    }

    return (
        <div className="container">
            <h1>Актуальные цены на квартиры</h1>
            <table>
                <thead>
                    <tr>
                        <th>
                            <div className="filter-container">
                                <span>Дом</span>
                                <input type="text" onKeyDown={handleBuildingKeyDown} onBlur={handleBuildingBlur} />
                            </div>
                        </th>
                        <th>
                            <div className="filter-container">
                                <span>Номер квартиры</span>
                                <input type="text" onKeyDown={handleFlatNumberKeyDown} onBlur={handleFlatNumberBlur} />
                            </div>
                        </th>
                        <th>Этаж</th>
                        <th>Комнаты</th>
                        <th>Площадь, м²</th>
                        <th
                            className={`sortable ${sortProperty === ACTUAL_PRICE_TOTAL ? 'active' : ''}`}
                            onClick={() => handleSortChange(ACTUAL_PRICE_TOTAL)}
                        >
                            Стоимость{' '}
                            <span className="sort-indicator">
                                {sortProperty === ACTUAL_PRICE_TOTAL ? (sortDirection === ASC ? '▲' : '▼') : '▲'}
                            </span>
                        </th>
                        <th
                            className={`sortable ${sortProperty === ACTUAL_PRICE_PER_M2 ? 'active' : ''}`}
                            onClick={() => handleSortChange(ACTUAL_PRICE_PER_M2)}
                        >
                            Цена за м²{' '}
                            <span className="sort-indicator">
                                {sortProperty === ACTUAL_PRICE_PER_M2 ? (sortDirection === ASC ? '▲' : '▼') : '▲'}
                            </span>
                        </th>
                        <th
                            className={`sortable ${sortProperty === MODIFIED_AT ? 'active' : ''}`}
                            onClick={() => handleSortChange(MODIFIED_AT)}
                        >
                            Дата обновления{' '}
                            <span className="sort-indicator">
                                {sortProperty === MODIFIED_AT ? (sortDirection === ASC ? '▲' : '▼') : '▲'}
                            </span>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {flatsData?.content.length > 0 &&
                        flatsData.content.map((flat) => (
                            <tr
                                key={flat.id}
                                onClick={() =>
                                    navigate('/history', { state: { flatId: flat.id, flatNumber: flat.number } })
                                }
                                style={{ cursor: 'pointer' }}
                            >
                                <td>{flat.building}</td>
                                <td>{flat.number}</td>
                                <td>{flat.floor}</td>
                                <td>{flat.rooms}</td>
                                <td>{flat.areaTotal.toFixed(2)}</td>
                                <td>{flat.actualPriceTotal.toLocaleString()} ₽</td>
                                <td>{flat.actualPricePerM2.toLocaleString()} ₽</td>
                                <td>{new Date(flat.modifiedAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                </tbody>
            </table>
            {flatsData.content?.length > 0 && (
                <div className="page-container">
                    <button disabled={flatsData.number <= 0} onClick={() => setPageNumber(pageNumber - 1)}>
                        Назад
                    </button>
                    <button disabled={flatsData.last} onClick={() => setPageNumber(pageNumber + 1)}>
                        Вперед
                    </button>
                </div>
            )}
        </div>
    );
};

export default FlatsTablePage;
