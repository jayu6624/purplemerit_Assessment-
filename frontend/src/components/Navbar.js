import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Don't show navbar on login and signup pages
  if (location.pathname === '/login' || location.pathname === '/signup') {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <div className="navbar-brand">
            <Link to="/" onClick={closeMobileMenu}>
              User Management
            </Link>
          </div>

          <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
            <span className={isMobileMenuOpen ? 'open' : ''}></span>
            <span className={isMobileMenuOpen ? 'open' : ''}></span>
            <span className={isMobileMenuOpen ? 'open' : ''}></span>
          </button>

          <div className={`navbar-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            {user ? (
              <>
                <div className="navbar-links">
                  {user.role === 'admin' ? (
                    <Link
                      to="/admin/dashboard"
                      className={location.pathname === '/admin/dashboard' ? 'active' : ''}
                      onClick={closeMobileMenu}
                    >
                      Dashboard
                    </Link>
                  ) : (
                    <Link
                      to="/profile"
                      className={location.pathname === '/profile' ? 'active' : ''}
                      onClick={closeMobileMenu}
                    >
                      Profile
                    </Link>
                  )}
                </div>

                <div className="navbar-user">
                  <span className="user-info">
                    {user.fullName}
                    <span className={`badge badge-${user.role}`}>
                      {user.role}
                    </span>
                  </span>
                  <button onClick={handleLogout} className="btn btn-secondary btn-sm" style={{color:"white", backgroundColor:"#1a375dff", borderRadius:"5px"}}>
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="navbar-auth">
                <Link 
                  to="/login" 
                  className={`nav-link ${location.pathname === '/login' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Login
                </Link>
                <Link 
                  to="/signup" 
                  className="btn btn-primary btn-sm"
                  onClick={closeMobileMenu}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
