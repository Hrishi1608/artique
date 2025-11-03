// src/pages/AddProductPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AddProductPage() {
  // State variable names now match the database
  const [name, setName] = useState(''); // Was 'title'
  const [price, setPrice] = useState('');
  const [image_url, setImageUrl] = useState(''); // Was 'imageUrl'
  
  const navigate = useNavigate();
  const { user } = useAuth();

  console.log('User on AddProductPage:', user);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      alert('You must be logged in to add a product.');
      navigate('/login');
      return;
    }
    
    // The newProduct object matches the backend model
    const newProduct = {
      name: name,
      price: parseInt(price),
      image_url: image_url,
      artist_id: user.id// ❗️ HARDCODED ARTIST ID for now
    };

    // The fetch URL points to your FastAPI backend
    fetch('http://localhost:8000/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    })
    .then(res => {
        if (!res.ok) {
            // If the server sends an error, show it
            return res.json().then(err => { throw new Error(err.detail) });
        }
        return res.json();
    })
    .then(product => {
      alert(`Product "${newProduct.name}" listed successfully!`);
      navigate('/marketplace');
    })
    .catch(err => {
        console.error("Error listing product:", err);
        alert(`Error: ${err.message}`);
    });
  };

  return (
    <div 
      className="container" 
      style={{ 
        paddingTop: '50px', 
        position: 'relative', // Fix for white screen
        zIndex: 1              // Fix for white screen
      }}
    >
      <div className="form-container">
        <h1>List a New Item for Sale</h1>
        <form onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label className="form-label">Product Name</label> 
            <input 
              type="text" 
              className="form-input" 
              // --- THIS WAS THE FIX ---
              value={name} 
              // -----------------------
              onChange={(e) => setName(e.target.value)} 
              required 
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Price (₹)</label>
            <input 
              type="number" 
              className="form-input" 
              value={price} 
              onChange={(e) => setPrice(e.target.value)} 
              required 
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Image URL</label>
            <input 
              type="text" 
              className="form-input" 
              value={image_url} 
              onChange={(e) => setImageUrl(e.target.value)} 
              placeholder="https://images.unsplash.com/..."
              required 
            />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-submit">List Item</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProductPage;