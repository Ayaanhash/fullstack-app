import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaSun, FaMoon, FaBell, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { currentUser, notifications } from '../../data/mockData';
import './Header.css';

function Header({ onToggleSidebar, onToggleTheme, theme }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="header">
      <div className="header-left">
        <button className="btn-icon" onClick={onToggleSidebar} aria-label="Toggle sidebar">
          <FaBars />
        </button>
        <Link to="/" className="logo">
          <span className="logo-icon">💪</span>
          <span className="logo-text text-gradient">GymVerse</span>
        </Link>
      </div>

      <div className="header-right">
        <button 
          className="btn-icon" 
          onClick={onToggleTheme}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <FaSun /> : <FaMoon />}
        </button>

        <div className="notification-wrapper">
          <button 
            className="btn-icon notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="Notifications"
          >
            <FaBell />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <div className="notification-header">
                <h3>Notifications</h3>
                <span className="badge badge-primary">{unreadCount} new</span>
              </div>
              <div className="notification-list">
                {notifications.map(notif => (
                  <div 
                    key={notif.id} 
                    className={`notification-item ${!notif.read ? 'unread' : ''}`}
                  >
                    <div className="notification-content">
                      <h4>{notif.title}</h4>
                      <p>{notif.message}</p>
                      <span className="notification-time">
                        {new Date(notif.time).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="user-menu-wrapper">
          <button 
            className="user-avatar-btn"
            onClick={() => setShowUserMenu(!showUserMenu)}
            aria-label="User menu"
          >
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name}
              className="avatar"
            />
          </button>

          {showUserMenu && (
            <div className="user-dropdown">
              <div className="user-info">
                <img src={currentUser.avatar} alt={currentUser.name} className="avatar" />
                <div>
                  <h4>{currentUser.name}</h4>
                  <p className="badge badge-success">{currentUser.membershipType}</p>
                </div>
              </div>
              <div className="user-menu-divider"></div>
              <Link to="/profile" className="user-menu-item" onClick={() => setShowUserMenu(false)}>
                <FaUser /> My Profile
              </Link>
              <button className="user-menu-item" onClick={() => alert('Logged out')}>
                <FaSignOutAlt /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
