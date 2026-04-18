import React from 'react';
import { Target, CheckCircle, AlertTriangle, ShieldAlert } from 'lucide-react';

export default function RiskMeter({ score, decision }) {
  const isNormal = score <= 40;
  const isSuspicious = score > 40 && score <= 70;
  const isHighRisk = score > 70;
  
  const color = isNormal ? '#4ade80' : isSuspicious ? '#facc15' : '#f87171'; // Green, Yellow, Red
  const IconComponent = isNormal ? CheckCircle : isSuspicious ? AlertTriangle : ShieldAlert;

  return (
    <div style={{ 
      padding: '24px', 
      backgroundColor: 'rgba(255,255,255,0.02)', 
      borderRadius: '12px', 
      border: `1px solid ${color}33`,
      boxShadow: `0 4px 20px ${color}11`
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ margin: 0, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px' }}>
          <Target color={color} size={22} />
          Risk Score
        </h3>
        <span style={{ fontSize: '32px', fontWeight: 'bold', color: color }}>
          {score} <span style={{ fontSize: '16px', color: '#8E8F94', fontWeight: 'normal' }}>/ 100</span>
        </span>
      </div>
      
      <div style={{ width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', height: '14px', borderRadius: '8px', overflow: 'hidden', marginBottom: '24px' }}>
        <div style={{ 
          width: `${score}%`, 
          backgroundColor: color, 
          height: '100%',
          transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: `0 0 10px ${color}`
        }} />
      </div>
      
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        gap: '10px',
        fontSize: '18px', 
        fontWeight: '600', 
        color: '#fff',
        backgroundColor: `${color}15`,
        padding: '12px',
        borderRadius: '8px'
      }}>
        System Decision: <span style={{ color: color, display: 'flex', alignItems: 'center', gap: '6px' }}><IconComponent size={20} /> {decision}</span>
      </div>
    </div>
  );
}
