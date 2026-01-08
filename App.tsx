
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardOverview from './components/DashboardOverview';
import ListingsManager from './components/ListingsManager';
import TransactionLog from './components/TransactionLog';
import UserManagement from './components/UserManagement';
import ScoutPortal from './components/ScoutPortal';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <HashRouter>
        <Layout isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode}>
          <Routes>
            <Route path="/" element={<DashboardOverview />} />
            <Route path="/listings" element={<ListingsManager />} />
            <Route path="/transactions" element={<TransactionLog />} />
            <Route path="/users" element={<UserManagement />} />
            <Route path="/scouts" element={<ScoutPortal />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </HashRouter>
    </div>
  );
};

export default App;
