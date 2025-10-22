import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useNotifications } from '../../contexts/NotificationContext';
import './Navbar.css';

function Navbar() {
  const { currentUser, userData, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          Ì≥ñ StoryHub
        </Link>

        {/* Search Bar */}
        <div className="navbar-search">
          <input 
            type="text" 
            placeholder="Search stories..." 
            className="search-input"
          />
        </div>

        {/* Navigation Links */}
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/stories" className="nav-link">Browse</Link>
          
          {currentUser ? (
            <>
              <Link to="/write" className="nav-link">Write</Link>
              <Link to="/library" className="nav-link">Library</Link>
              <Link to="/notifications" className="nav-link">
                Notifications
                {unreadCount > 0 && (
                  <span className="notification-badge">{unreadCount}</span>
                )}
              </Link>
              
              {/* User Menu */}
              <div className="user-menu">
                <button 
                  className="user-avatar"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {userData?.profilePicture ? (
                    <img src={userData.profilePicture} alt="Profile" />
                  ) : (
                    <div className="avatar-placeholder">
                      {userData?.displayName?.charAt(0) || 'U'}
                    </div>
                  )}
                </button>
                
                {isMenuOpen && (
                  <div className="dropdown-menu">
                    <Link 
                      to={`/profile/${currentUser.uid}`} 
                      className="dropdown-item"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Profile
                    </Link>
                    <Link 
                      to="/settings" 
                      className="dropdown-item"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Settings
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="dropdown-item logout-btn"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <Link to="/auth" className="nav-link login-btn">Login</Link>
          )}

          {/* Theme Toggle */}
          <button 
            onClick={toggleDarkMode}
            className="theme-toggle"
            aria-label="Toggle dark mode"
          >
            {darkMode ? '‚òÄÔ∏è' : 'Ìºô'}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
