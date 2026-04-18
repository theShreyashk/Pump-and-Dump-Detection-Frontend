import React, { useState, useEffect } from 'react';
import { Activity, TrendingUp, AlertTriangle, RefreshCw, ExternalLink, CheckCircle, Info, ShieldAlert, Newspaper } from 'lucide-react';
import { API_URL } from '../api';

export default function PumpStocks() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedStock, setExpandedStock] = useState(null);

  const fetchStocks = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_URL}/top-pump-stocks`);
      if (!response.ok) throw new Error('Failed to fetch pump stocks');
      const data = await response.json();
      setStocks(data.stocks || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStocks();
  }, []);

  return (
    <div className="page-wrapper fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Top 5 Pump Stocks (Real-Time)</h2>
          <button 
            onClick={fetchStocks}
            disabled={loading}
            className="btn-outline"
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', fontSize: '13px', opacity: loading ? 0.6 : 1 }}
          >
            <RefreshCw size={14} style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
            Refresh
          </button>
        </div>
        
        <div className="table-container">
          {loading ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Activity className="spinner-icon" size={24} style={{ marginBottom: '10px', color: 'var(--accent-orange)' }} />
              Scanning market for real-time pump signals...
            </div>
          ) : error ? (
            <div style={{ padding: '20px', color: '#FF3333', textAlign: 'center' }}>
              Error loading stocks: {error}
            </div>
          ) : stocks.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No stocks currently matching the extremely strict 10% surge and 2x volume criteria today.
            </div>
          ) : (
            <table className="modern-table">
              <thead>
                <tr>
                  <th>Stock Symbol</th>
                  <th>Price (₹)</th>
                  <th>Price Change %</th>
                  <th>Volume Ratio</th>
                  <th>Pump Probability</th>
                  <th>
                    Sentiment 
                    <span title="Sentiment is based on recent news headlines using NLP analysis." style={{ cursor: 'help', marginLeft: '6px', opacity: 0.7 }}>
                      <Info size={14} style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px' }} />
                    </span>
                  </th>
                  <th>Final Decision</th>
                </tr>
              </thead>
              <tbody>
                {stocks.map((stock) => (
                  <React.Fragment key={stock.id}>
                  <tr>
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
                    <td>₹{stock.price.toFixed(2)}</td>
                    <td className={stock.change > 10 ? 'text-red font-bold' : (stock.change > 5 ? 'text-orange font-bold' : '')}>
                      {stock.change > 5 && <TrendingUp size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />}
                      {stock.change > 0 ? '+' : ''}{stock.change}%
                    </td>
                    <td className={stock.volumeRatio > 4 ? 'text-yellow font-bold' : (stock.volumeRatio > 2 ? 'text-yellow' : '')}>
                      {stock.volumeRatio}x
                    </td>
                    <td>
                      <span className="glowing-badge">
                        <AlertTriangle size={12} style={{ verticalAlign: 'middle' }} /> {stock.pumpProb}%
                      </span>
                    </td>
                    <td>
                      {(() => {
                        const badgeConfigs = {
                          'Strong Positive': { bg: 'rgba(21, 128, 61, 0.2)', border: 'rgba(21, 128, 61, 0.4)', color: '#4ade80', icon: '😊' },
                          'Weak Positive': { bg: 'rgba(74, 222, 128, 0.15)', border: 'rgba(74, 222, 128, 0.3)', color: '#86efac', icon: '🙂' },
                          'Neutral': { bg: 'rgba(156, 163, 175, 0.15)', border: 'rgba(156, 163, 175, 0.3)', color: '#9ca3af', icon: '😐' },
                          'Weak Negative': { bg: 'rgba(249, 115, 22, 0.15)', border: 'rgba(249, 115, 22, 0.3)', color: '#fb923c', icon: '😟' },
                          'Strong Negative': { bg: 'rgba(220, 38, 38, 0.2)', border: 'rgba(220, 38, 38, 0.4)', color: '#f87171', icon: '😡' },
                          'No Data': { bg: 'rgba(59, 130, 246, 0.15)', border: 'rgba(59, 130, 246, 0.3)', color: '#60a5fa', icon: '❓' }
                        };
                        const label = stock.sentimentLabel || 'No Data';
                        const config = badgeConfigs[label] || badgeConfigs['Neutral'];
                        
                        return (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <span style={{ 
                              display: 'inline-flex', alignItems: 'center', gap: '6px', 
                              padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '600',
                              backgroundColor: config.bg,
                              color: config.color,
                              border: `1px solid ${config.border}`,
                              width: 'max-content'
                            }}>
                              {config.icon} {label}
                            </span>
                            <div style={{ fontSize: '10px', color: '#9ca3af', display: 'flex', gap: '6px', marginLeft: '2px' }}>
                              <span>Score: {stock.sentimentScore ?? 0}</span>
                              <span style={{ opacity: 0.5 }}>|</span>
                              <span>{stock.articleCount ?? 0} Articles</span>
                            </div>
                          </div>
                        );
                      })()}
                    </td>
                    <td>
                      {(() => {
                        const decision = stock.finalDecision || 'Uncertain ⚠️';
                        const isGenuine = decision.includes('Genuine');
                        const isSuspicious = decision.includes('Suspicious');
                        const isRisk = decision.includes('Manipulation Risk');
                        
                        const color = isGenuine ? '#4ade80' : isSuspicious ? '#facc15' : isRisk ? '#f87171' : '#60a5fa';
                        const IconComponent = isGenuine ? CheckCircle : isSuspicious ? AlertTriangle : isRisk ? ShieldAlert : Info;
                        
                        return (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: color, fontWeight: 'bold' }}>
                              <IconComponent size={16} />
                              {decision}
                            </div>
                            {stock.topArticles && stock.topArticles.length > 0 && (
                              <button 
                                onClick={() => setExpandedStock(expandedStock === stock.id ? null : stock.id)}
                                style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', color: 'var(--text-secondary)', fontSize: '11px', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', width: 'fit-content' }}
                              >
                                {expandedStock === stock.id ? 'Hide Sources ▲' : 'View Source Articles ▼'}
                              </button>
                            )}
                          </div>
                        );
                      })()}
                    </td>
                  </tr>
                  
                  {expandedStock === stock.id && stock.topArticles && stock.topArticles.length > 0 && (
                    <tr style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
                      <td colSpan="7" style={{ padding: '16px 20px', borderTop: 'none', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '500' }}>
                          <Newspaper size={16} /> Breaking News Analysed (Top Results)
                        </div>
                        <div style={{ display: 'grid', gap: '8px', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                          {stock.topArticles.map((article, idx) => (
                            <a 
                              key={idx} 
                              href={article.url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              style={{ 
                                display: 'block', 
                                padding: '12px 14px', 
                                backgroundColor: 'rgba(255, 153, 0, 0.05)', 
                                border: '1px solid rgba(255, 153, 0, 0.1)', 
                                borderRadius: '6px', 
                                color: 'var(--text-primary)', 
                                textDecoration: 'none',
                                fontSize: '13px',
                                lineHeight: '1.4'
                              }}
                            >
                              {article.title}
                            </a>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
