import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { API_URL } from '../api';

export default function Watchlist({ user }) {
  const [stock, setStock] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWatchlist = async () => {
    try {
      const response = await fetch(`${API_URL}/watchlist`);
      const data = await response.json();
      setWatchlist(data);
    } catch (err) {
      console.error('Failed to fetch watchlist:', err);
    }
  };

  useEffect(() => {
    fetchWatchlist();
    const interval = setInterval(fetchWatchlist, 30000); // 30s poll
    return () => clearInterval(interval);
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const userEmail = user?.email;
    
    if (!stock || !userEmail) {
      setError('Please provide a stock symbol and ensure you are logged in.');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await fetch(`${API_URL}/add-stock`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ stock, email: userEmail }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.detail || 'Failed to add to watchlist');
      }

      setMessage(data.message);
      setStock('');
      fetchWatchlist();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (targetStock, targetEmail) => {
    try {
      const response = await fetch(`${API_URL}/remove-stock`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ stock: targetStock, email: targetEmail }),
      });

      if (!response.ok) {
        throw new Error('Failed to remove alert');
      }

      fetchWatchlist();
    } catch (err) {
      console.error(err);
      setError('Failed to remove alert');
    }
  };

  return (
    <div className="card" style={{display: 'flex', flexDirection: 'column', height: '100%', minHeight: '400px'}}>
      <h2 className="card-title" style={{marginBottom: '15px'}}>Alert Watchlist</h2>
      
      <form onSubmit={handleAdd} style={{display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px'}}>
        <input 
          type="text" 
          className="analyze-input" 
          placeholder="Stock Symbol (e.g. TCS)"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />
        <button className="btn-solid" type="submit" disabled={loading} style={{width: '100%', marginTop: '5px'}}>
          {loading ? 'Adding...' : 'Add Alert +'}
        </button>
      </form>

      {error && <div style={{color: '#FF3366', fontSize: '13px', marginBottom: '10px'}}>{error}</div>}
      {message && <div style={{color: '#33FF66', fontSize: '13px', marginBottom: '10px'}}>{message}</div>}

      <div style={{marginTop: 'auto', display: 'flex', flexDirection: 'column', flex: 1}}>
        <div style={{fontWeight: '600', marginBottom: '10px', color: '#8E8F94'}}>Tracking list</div>
        <div style={{overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1}}>
          {watchlist.length === 0 ? (
            <div style={{color: '#8E8F94', fontSize: '13px', textAlign: 'center', marginTop: '20px'}}>No alerts configured</div>
          ) : (
            watchlist.map((item, index) => (
              <div key={index} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#1B1C21', padding: '10px', borderRadius: '8px', border: '1px solid #333'}}>
                <div>
                  <div style={{fontWeight: '500', fontSize: '14px', color: '#FFF'}}>{item.stock}</div>
                  <div style={{fontSize: '11px', color: '#8E8F94'}}>{item.email}</div>
                </div>
                <div>
                  {item.status === 'Alert Triggered' ? (
                     <span className="badge-red" style={{fontSize: '11px'}}>{item.status}</span>
                  ) : (
                     <span className="badge-green" style={{fontSize: '11px', background: 'rgba(51, 255, 102, 0.1)', color: '#33FF66'}}>{item.status}</span>
                  )}
                  <button 
                    onClick={() => handleDelete(item.stock, item.email)}
                    style={{background: 'none', border: 'none', color: '#8E8F94', cursor: 'pointer', padding: '5px', marginLeft: '10px'}}
                    title="Remove Alert"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
