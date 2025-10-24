// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // 1. Import useNavigate
import { useAuth } from '../context/AuthContext';
// You'll want to create and import a CSS file for this page
// import '../assets/Login.css'; 

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth(); // Get the login function from our context
  const navigate = useNavigate(); // 2. Initialize the navigate function

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    fetch(`http://localhost:3001/users?email=${email}&password=${password}`)
      .then(res => res.json())
      .then(users => {
        if (users.length > 0) {
          alert('Login successful!');
          login(users[0]); // Save the user to our global state
          navigate('/marketplace'); // 3. Redirect to the marketplace on success!
        } else {
          setError('Invalid email or password.');
        }
      })
      .catch(() => setError('An error occurred. Please try again.'));
  };

  return (
    // This is a basic layout. You can style it to match your Login.html design.
    <div className="container" style={{ paddingTop: '100px', color: 'black' }}>
      <div className="form-container">
        <h1 className="form-title">Login to Artique</h1>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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