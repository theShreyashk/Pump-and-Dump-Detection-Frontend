import React from 'react';
import { Info } from 'lucide-react';

export default function ExplanationPanel({ data }) {
  return (
    <div className="card" style={{ padding: '24px', backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', boxShadow: 'none' }}>
      <h3 style={{ margin: '0 0 20px 0', display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '18px' }}>
        <Info size={20} color="#60a5fa" /> Why Flagged?
      </h3>
      
      <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px' }}>
        <ul style={{ listStyleType: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '15px' }}>
          <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#FF7733' }}>•</span> The stock's price increased by <strong style={{ color: '#fff' }}>{data.price_change_pct}%</strong> recently.
          </li>
          <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#FF7733' }}>•</span> Trading volume is <strong style={{ color: '#fff' }}>{data.volume_ratio} times</strong> higher than normal.
          </li>
          <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#FF7733' }}>•</span> Strong positive momentum detected: <strong style={{ color: '#fff' }}>{data.momentum_detected ? 'Yes' : 'No'}</strong>.
          </li>
          <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#FF7733' }}>•</span> RSI technical indicator value is <strong style={{ color: '#fff' }}>{data.rsi_value}</strong>.
          </li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#FF7733' }}>•</span> News Sentiment Score: <strong style={{ color: '#fff' }}>{data.sentimentScore} ({data.sentimentLabel})</strong>.
          </li>
        </ul>
      </div>

      <div style={{ 
        marginTop: '20px', 
        padding: '16px', 
        backgroundColor: data.sentimentScore > 0.3 ? 'rgba(74, 222, 128, 0.1)' : data.sentimentScore >= 0 ? 'rgba(250, 204, 21, 0.1)' : 'rgba(248, 113, 113, 0.1)', 
        borderLeft: `4px solid ${data.sentimentScore > 0.3 ? '#4ade80' : data.sentimentScore >= 0 ? '#facc15' : '#f87171'}`, 
        borderRadius: '4px', 
        color: '#fff',
        fontSize: '15px',
        lineHeight: '1.5'
      }}>
        <strong>Conclusion:</strong> 
        {data.sentimentScore > 0.3 
          ? " This rise is supported by strong positive news, making it more likely to be genuine growth." 
          : data.sentimentScore >= 0 
            ? " This rise is not strongly supported by news, keeping the risk level elevated." 
            : " This rise happens amidst negative news, significantly increasing the risk of artificial manipulation."}
      </div>
    </div>
  );
}
