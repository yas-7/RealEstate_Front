import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import FlatsTablePage from './pages/FlatsTablePage';
import PriceHistoryChartPage from './pages/PriceHistoryChartPage';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FlatsTablePage />} />
        <Route path="/history" element={<PriceHistoryChartPage />} />
      </Routes>
    </Router>
  );
};

export default App;
