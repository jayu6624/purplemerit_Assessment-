import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    
    <div className="home-container">
        
      <div className="home-content">
        <div className="home-hero">
          <h1 className="home-title">Welcome to User Management System</h1>
          <p className="home-subtitle">
            A comprehensive solution for managing users, roles, and permissions
          </p>
        </div>

        <div className="home-features">
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>User Management</h3>
            <p>Efficiently manage users and their profiles</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Authentication</h3>
            <p>JWT-based authentication and authorization</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚙️</div>
            <h3>Admin Dashboard</h3>
            <p>Powerful admin tools to manage your system</p>
          </div>
        </div>

        <div className="home-actions">
          {!user ? (
            <>
              <Link to="/login" className="btn btn-primary">
                Login
              </Link>
              <Link to="/signup" className="btn btn-secondary">
                Register
              </Link>
            </>
          ) : (
            <div className="welcome-message">
              <p>Welcome back, {user.name}!</p>
              <Link 
                to={user.role === 'admin' ? '/admin/dashboard' : '/profile'} 
                className="btn btn-primary"
              >
                Go to Dashboard
              </Link>
            </div>
          )}
        </div>

        <div className="home-info">
          <div className="info-section">
            <h3>For Users</h3>
            <ul>
              <li>Create and manage your profile</li>
              <li>Secure access to your data</li>
              <li>Update your information anytime</li>
            </ul>
          </div>
          <div className="info-section">
            <h3>For Administrators</h3>
            <ul>
              <li>View and manage all users</li>
              <li>Assign roles and permissions</li>
              <li>Monitor system activity</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
