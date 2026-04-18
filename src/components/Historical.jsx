import React, { useState, useEffect } from 'react';
import { Activity, TrendingUp, AlertTriangle, RefreshCw, Calendar, ExternalLink } from 'lucide-react';
import { API_URL } from '../api';

export default function Historical() {
  const [historicalStocks, setHistoricalStocks] = useState([]);
  const [loadingHistorical, setLoadingHistorical] = useState(true);
  const [historicalError, setHistoricalError] = useState('');
  const [period, setPeriod] = useState('1mo');

  const fetchHistoricalStocks = async () => {
    setLoadingHistorical(true);
    setHistoricalError('');
    try {
      const response = await fetch(`${API_URL}/historical-pump-stocks?period=${period}`);
      if (!response.ok) throw new Error('Failed to fetch historical pump stocks');
      const data = await response.json();
      setHistoricalStocks(data.stocks || []);
    } catch (err) {
      setHistoricalError(err.message);
    } finally {
      setLoadingHistorical(false);
    }
  };

  useEffect(() => {
    fetchHistoricalStocks();
  }, [period]);

  return (
    <div className="page-wrapper fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="card">
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <h2 className="card-title">Historical Pump Stocks</h2>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'var(--text-primary)',
                padding: '6px 12px',
                borderRadius: '8px',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="1mo" style={{ background: 'var(--card-bg)' }}>1 Month</option>
              <option value="3mo" style={{ background: 'var(--card-bg)' }}>3 Months</option>
              <option value="6mo" style={{ background: 'var(--card-bg)' }}>6 Months</option>
            </select>
          </div>
          <button 
            onClick={fetchHistoricalStocks}
            disabled={loadingHistorical}
            className="btn-outline"
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', fontSize: '13px', opacity: loadingHistorical ? 0.6 : 1 }}
          >
            <RefreshCw size={14} style={{ animation: loadingHistorical ? 'spin 1s linear infinite' : 'none' }} />
            Refresh
          </button>
        </div>
        
        <div className="table-container">
          {loadingHistorical ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Activity className="spinner-icon" size={24} style={{ marginBottom: '10px', color: 'var(--accent-orange)' }} />
              Scanner running for {period === '1mo' ? '1 month' : period === '3mo' ? '3 months' : '6 months'}...
            </div>
          ) : historicalError ? (
            <div style={{ padding: '20px', color: '#FF3333', textAlign: 'center' }}>
              Error loading historical stocks: {historicalError}
            </div>
          ) : historicalStocks.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No pump activity detected in the selected {period === '1mo' ? '1 month' : period === '3mo' ? '3 months' : '6 months'} period
            </div>
          ) : (
            <table className="modern-table">
              <thead>
                <tr>
                  <th>Stock Symbol</th>
                  <th>Date of Pump</th>
                  <th>Price Change %</th>
                  <th>Volume Ratio</th>
                  <th>Pump Probability</th>
                  <th>Risk Level</th>
                </tr>
              </thead>
              <tbody>
                {historicalStocks.slice(0, 20).map((stock) => (
                  <tr key={stock.id}>
                    <td style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <a 
                        href={`https://in.tradingview.com/chart/?symbol=NSE:${stock.symbol.replace('.NS', '').replace('.BO', '')}`}
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ color: 'var(--accent-orange)', display: 'flex', alignItems: 'center' }}
                        title="Open in TradingView"
                      >
                        <ExternalLink size={14} />
                      </a>
                      {stock.symbol}
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}><Calendar size={12} style={{ display: 'inline', marginRight:'4px', verticalAlign:'middle' }}/> {stock.date}</td>
                    <td className={stock.change > 15 ? 'text-red font-bold' : (stock.change > 10 ? 'text-orange font-bold' : '')}>
                      {stock.change > 10 && <TrendingUp size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />}
                      {stock.change > 0 ? '+' : ''}{stock.change}%
                    </td>
                    <td className={stock.volumeRatio > 4 ? 'text-yellow font-bold' : ''}>
                      {stock.volumeRatio}x
                    </td>
                    <td>
                      <span className="glowing-badge">
                        <AlertTriangle size={12} style={{ verticalAlign: 'middle' }} /> {stock.pumpProb}%
                      </span>
                    </td>
                    <td className="text-red font-bold">
                      <AlertTriangle size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                      {stock.risk}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
