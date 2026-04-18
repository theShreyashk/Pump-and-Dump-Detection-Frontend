import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Watchlist from './Watchlist';

export default function Alerts() {
  const { user } = useOutletContext();

  return (
    <div className="page-wrapper fade-in">
      <div className="dashboard-grid" style={{ gridTemplateColumns: 'minmax(0, 800px)' }}>
        <div className="left-column">
          <Watchlist user={user} />
        </div>
      </div>
    </div>
  );
}
