// src/components/SignUpModal.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function SignUpModal({ onClose }) {
  // State to manage which part of the modal is visible: 'choice', 'userForm', 'artistRedirect'
  const [view, setView] = useState('choice');

  const handleUserSignup = (e) => {
    e.preventDefault();
    alert("User signed up successfully!");
    onClose(); // Close the modal after signup
  };

  return (
    <div id="signin-overlay" className="overlay" style={{ display: 'flex' }}>
      <div className="container">
        <h1>Welcome to Artique</h1>
        <p>Your gateway to exquisite art pieces.</p>

        {/* --- Conditional Rendering Based on State --- */}

        {/* Initial Choice View */}
        {view === 'choice' && (
          <div id="signup-choice">
            <p>Sign up as:</p>
            <button className="role-btn" onClick={() => setView('userForm')}>👤 User</button>
            <button className="role-btn" onClick={() => setView('artistRedirect')}>🎨 Artist</button>
          </div>
        )}

        {/* User Sign Up Form View */}
        {view === 'userForm' && (
          <form id="user-form" onSubmit={handleUserSignup}>
            <input type="text" placeholder="Enter username" required />
            <input type="password" placeholder="Enter password" required />
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Sign Up</button>
            <p style={{ marginTop: '15px' }}>
              Already have an account? <Link to="/login" onClick={onClose} style={{ color: '#ffb199' }}>Login</Link>
            </p>
          </form>
        )}

        {/* Artist Redirect View */}
        {view === 'artistRedirect' && (
          <div id="artist-redirect">
            <p>Redirecting you to <strong>Artist Sign Up</strong>...</p>
            <Link to="/signup/artist">
              <button className="role-btn">Continue →</button>
            </Link>
          </div>
        )}

        <button className="close-btn" onClick={onClose}>✖</button>
      </div>
    </div>
  );
}

export default SignUpModal;