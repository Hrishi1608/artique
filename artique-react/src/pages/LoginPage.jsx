// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// import '../assets/Login.css'; // Make sure you have this CSS file

function LoginPage() {
  // --- 1. UPDATED: Changed 'email' to 'username' ---
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // --- 2. UPDATED: Fetching your new FastAPI login endpoint ---
      const response = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Send username and password in the body
        body: JSON.stringify({ username, password }), 
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle errors from FastAPI (e.g., "Artist not found")
        throw new Error(data.detail || 'Login failed');
      }
     

      // --- 3. SUCCESS ---
      alert('Login successful! Welcome, ' + data.username);
      
      // Save the user data (artist_id, username) to your global context
      // Your AuthContext will need to be set up to handle this object
      login({ id: data.artist_id, username: data.username, role: 'artist' });
      login(data); 
      
      navigate('/marketplace'); // Redirect to the marketplace

    } catch (err) {
      console.error('Login error:', err);
      setError(err.message);
    }
  };

  return (
    <div 
      className="container" 
      style={{ 
        paddingTop: '100px', 
        color: 'black',
        position: 'relative', // Added zIndex fix
        zIndex: 1 
      }}
    >
      <div className="form-container">
        <h1 className="form-title">Login to Artique</h1>
        <form onSubmit={handleLogin}>
          
          {/* --- 4. UPDATED: Changed Email to Username --- */}
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-input"
              placeholder="Your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

          <div className="form-actions">
            <button type="submit" className="btn btn-next">Login</button>
          </div>
          <p style={{ textAlign: 'center', marginTop: '20px' }}>
            Don't have an account? <Link to="/signup/artist">Sign Up as an Artist</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;