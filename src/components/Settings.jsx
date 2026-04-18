import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Settings as SettingsIcon, Bell, Shield, Moon } from 'lucide-react';

export default function Settings() {
  const { user } = useOutletContext();
  const [username, setUsername] = useState(user?.username || 'Trader');
  const [isLightMode, setIsLightMode] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = () => {
    setSuccessMsg('Changes saved successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // Apply light mode class to body when toggled
  React.useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [isLightMode]);

  return (
    <div className="page-wrapper fade-in">
      <div className="dashboard-grid">
        <div className="left-column">
          <div className="card">
            <h2 className="card-title" style={{marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px'}}>
              <SettingsIcon size={20} color="var(--accent-orange)" /> Settings
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              <div style={{ background: 'var(--card-inner-bg)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
                  <Shield size={20} color="var(--accent-pink)" />
                  <h3 style={{ fontSize: '16px' }}>Account Information</h3>
                </div>
                <div style={{ paddingLeft: '35px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                  <p style={{ marginBottom: '8px' }}>Tracking notifications for: <strong>{user?.email || 'N/A'}</strong></p>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '15px' }}>
                    Username:
                    <input 
                      type="text" 
                      value={username} 
                      onChange={(e) => setUsername(e.target.value)} 
                      style={{ 
                        background: 'var(--input-bg)', 
                        border: '1px solid var(--border-color)', 
                        color: 'var(--text-primary)', 
                        padding: '10px 12px', 
                        borderRadius: '8px',
                        outline: 'none',
                        width: '100%',
                        maxWidth: '250px'
                      }} 
                    />
                  </label>
                </div>
              </div>



              <div style={{ background: 'var(--card-inner-bg)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
                  <Moon size={20} color="#00F0FF" />
                  <h3 style={{ fontSize: '16px' }}>Appearance</h3>
                </div>
                <div style={{ paddingLeft: '35px', color: 'var(--text-secondary)', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>Toggle between Dark Mode and Light Mode</span>
                  <button 
                    onClick={() => setIsLightMode(!isLightMode)}
                    style={{
                      background: isLightMode ? '#00F0FF' : 'rgba(255,255,255,0.1)',
                      border: 'none',
                      borderRadius: '20px',
                      width: '50px',
                      height: '24px',
                      position: 'relative',
                      cursor: 'pointer',
                      transition: 'background 0.3s'
                    }}
                  >
                    <div style={{
                      position: 'absolute',
                      top: '2px',
                      left: isLightMode ? '28px' : '2px',
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: '#fff',
                      transition: 'left 0.3s'
                    }} />
                  </button>
                </div>
              </div>

            </div>

            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '15px' }}>
              {successMsg && <span style={{ color: 'var(--accent-green)', fontSize: '14px' }}>{successMsg}</span>}
              <button className="btn-solid" onClick={handleSave}>Save Changes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
