import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { 
  BarChart2, TrendingUp, Calendar, Bell, Settings as SettingsIcon, LogOut, User as UserIcon, Activity
} from 'lucide-react';

export default function Layout({ user, onLogout }) {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard/main', icon: BarChart2 },
    { name: 'Pump Stocks', path: '/dashboard/pump-stocks', icon: TrendingUp },
    { name: 'Historical', path: '/dashboard/historical', icon: Calendar },
    { name: 'Alerts', path: '/dashboard/alerts', icon: Bell },
    { name: 'Settings', path: '/dashboard/settings', icon: SettingsIcon },
  ];

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className="app-sidebar">
        <div className="sidebar-logo">
          <Activity size={24} color="var(--accent-orange)" />
        </div>
        
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              title={item.name}
            >
              <item.icon size={22} />
              <span className="sidebar-link-text">{item.name}</span>
            </NavLink>
          ))}
        </nav>
        
        <div className="sidebar-bottom">
          <button className="sidebar-link logout-btn" onClick={onLogout} title="Logout">
            <LogOut size={22} />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="layout-content">
        
        {/* Top Navbar */}
        <header className="content-header">
          <div></div> {/* For spacing */}
          <div className="user-pill">
            <div className="user-icon-bg">
              <UserIcon size={14} color="#FFF" />
            </div>
            <span className="username-text">{user?.username || 'Trader'}</span>
          </div>
        </header>

        {/* Page Content */}
        <main className="page-content">
          <Outlet context={{ user }} />
        </main>
      </div>
    </div>
  );
}
