import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import MainDashboard from './components/MainDashboard';
import PumpStocks from './components/PumpStocks';
import Historical from './components/Historical';
import Alerts from './components/Alerts';
import Settings from './components/Settings';
import Auth from './components/Auth';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={!user ? <Auth onLogin={handleLogin} /> : <Navigate to="/dashboard" replace />} 
        />
        
        {/* Nested Dashboard Layout Routes */}
        <Route 
          path="/dashboard" 
          element={user ? <Layout user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} 
        >
          <Route index element={<Navigate to="main" replace />} />
          <Route path="main" element={<MainDashboard />} />
          <Route path="pump-stocks" element={<PumpStocks />} />
          <Route path="historical" element={<Historical />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route 
          path="/" 
          element={<Navigate to={user ? "/dashboard" : "/login"} replace />} 
        />
      </Routes>
    </BrowserRouter>
  );
}
