// src/components/Navbar.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

function Navbar({ onSignUpClick }) {
  const { currentUser, logout } = useAuth(); // Ensure logout is destructured here

  return (
    <nav>
      <div className="logo-section">
        <div className="logo">
          <div className="logo-icon">🎨</div>
          Artique
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/courses">Courses</Link>
        </div>
      </div>

      <div className="nav-right">
        <div className="search-box">
          <span>🔍</span>
          <input type="text" placeholder="Search" />
        </div>

        {currentUser ? (
          // If a user IS logged in
          <div className="auth-section" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            {currentUser.role === 'admin' && (
              <Link to="/admin">
                <button className="btn-secondary">Admin</button>
              </Link>
            )}
            {currentUser.role === 'artist' && (
              <>
                <Link to="/products/new">
                  <button className="btn-secondary">List Item</button>
                </Link>
                <Link to="/courses/new">
                  <button className="btn-secondary">Create Course</button>
                </Link>
              </>
            )}
            <span>Welcome, {currentUser.username}</span>
            <button className="signup-btn" onClick={logout}>Logout</button> {/* This is the key fix */}
          </div>
        ) : (
          // If NO user is logged in
          <div className="auth-section" style={{ display: 'flex', gap: '10px' }}>
            <Link to="/login">
              <button className="btn-secondary">Login</button>
            </Link>
            <button className="signup-btn" onClick={onSignUpClick}>Signup</button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;