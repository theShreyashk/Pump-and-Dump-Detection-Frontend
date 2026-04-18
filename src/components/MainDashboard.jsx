import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceDot 
} from 'recharts';
import { Target, ExternalLink, Newspaper } from 'lucide-react';
import RiskMeter from './RiskMeter';
import ExplanationPanel from './ExplanationPanel';
import { API_URL } from '../api';

export default function MainDashboard() {
  const [stockSymbol, setStockSymbol] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!stockSymbol) return;
    
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/analyze?stock=${stockSymbol}`);
      if (!response.ok) {
        throw new Error(await response.text());
      }
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Failed to analyze stock. Make sure backend is running and symbol is valid.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const isPump = payload[0].payload.is_pump;
      return (
        <div style={{ background: '#1B1C21', border: '1px solid #333', padding: '10px', borderRadius: '8px', color: '#fff' }}>
          <p style={{ margin: 0, fontSize: '12px', color: '#8E8F94' }}>{label}</p>
          <p style={{ margin: '5px 0 0 0', fontWeight: 'bold' }}>
            <Target size={14} style={{ display: 'inline', marginRight: '5px', color: '#FF7733' }} /> 
            {payload[0].value} {isPump && <span style={{color: '#FF3366', fontSize:'12px', marginLeft:'5px'}}>(Pump)</span>}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="page-wrapper fade-in">
      <div className="dashboard-grid-main">
        {/* Pump & Dump Analysis Card */}
        <div className="card">
          <div className="card-header" style={{ marginBottom: '10px' }}>
            <h2 className="card-title">Pump & Dump Analysis</h2>
            <div style={{display:'flex', gap:'10px'}}>
              <button className="btn-outline" onClick={() => {setStockSymbol(''); setResult(null); setError('');}}>Clear</button>
              <button className="btn-solid" onClick={handleAnalyze}>
                {loading ? 'Analyzing...' : 'Analyze +'}
              </button>
            </div>
          </div>
          
          <p className="dashboard-note" style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '20px' }}>
            Detects sudden volume and price spikes matched against latest news metrics to evaluate true risk.
          </p>

          <form onSubmit={handleAnalyze} className="analyze-form" style={{marginBottom: '20px'}}>
            <input 
              type="text" 
              className="analyze-input" 
              placeholder="Enter Stock Symbol (e.g., RELIANCE)"
              value={stockSymbol}
              onChange={(e) => setStockSymbol(e.target.value)}
            />
          </form>
          
          {error && <div style={{color:'#f87171', marginBottom:'15px', fontSize:'14px'}}>{error}</div>}

          {result ? (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <RiskMeter score={result.risk_score} decision={result.finalDecision} />
              <ExplanationPanel data={result} />
            </div>
          ) : (
            <div className="stats-row" style={{ opacity: 0.5 }}>
              <div className="stat-group">
                <span className="stat-label">Risk Score</span>
                <span className="stat-value">-- / 100</span>
              </div>
              <div className="stat-group">
                <span className="stat-label">System Decision</span>
                <span className="stat-value">--</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Charts and News */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card chart-card">
            <div className="card-header">
              <h2 className="card-title">Overview Statistic (1M)</h2>
              {result && stockSymbol && (
                <a 
                  href={`https://in.tradingview.com/chart/?symbol=NSE:${stockSymbol.replace('.NS', '').replace('.BO', '')}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ display: 'flex', alignItems: 'center', gap: '5px', textDecoration: 'none', fontSize: '12px', padding: '4px 10px' }}
                  title="Open in TradingView"
                >
                  <ExternalLink size={14} />
                  View in TradingView
                </a>
              )}
            </div>

            <div style={{ height: '350px', width: '100%', position: 'relative' }}>
              {result && result.chart_data ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={result.chart_data}>
                    <defs>
                      <linearGradient id="colorClose" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#FF3366" />
                        <stop offset="50%" stopColor="#FF7733" />
                        <stop offset="100%" stopColor="#FF3366" />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="date" hide />
                    <YAxis domain={['auto', 'auto']} hide />
                    <Tooltip content={<CustomTooltip />} />
                    <Line 
                      type="monotone" 
                      dataKey="close" 
                      stroke="url(#colorClose)" 
                      strokeWidth={3} 
                      dot={false}
                      activeDot={{ r: 6, fill: '#FFFFFF', stroke: '#FF3366', strokeWidth: 2 }} 
                    />
                    {result.chart_data.map((entry, index) => 
                      entry.is_pump && (
                        <ReferenceDot key={index} x={entry.date} y={entry.close} r={4} fill="#FF3333" stroke="#FFF" />
                      )
                    )}
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#8E8F94' }}>
                  Enter a stock symbol to view charts
                </div>
              )}
            </div>
          </div>

          {/* Moved News Snippet out from under left analysis section to right side card */}
          {result && result.topArticles && result.topArticles.length > 0 && (
            <div className="card">
              <h4 style={{ margin: '0 0 16px 0', fontSize: '16px', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Newspaper size={18} color="#FF7733" /> Breaking News Analyzed
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {result.topArticles.map((article, idx) => (
                  <a 
                    key={idx} 
                    href={article.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ 
                      display: 'block', 
                      padding: '12px 16px', 
                      backgroundColor: 'rgba(255, 255, 255, 0.03)', 
                      border: '1px solid rgba(255, 255, 255, 0.05)', 
                      borderRadius: '8px', 
                      color: 'var(--text-primary)', 
                      textDecoration: 'none',
                      fontSize: '14px',
                      lineHeight: '1.5',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 119, 51, 0.1)'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)'}
                  >
                    {article.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
