// src/pages/AddProductPage.jsx
import React, { useState } from 'react'; // This is the corrected line
import { useNavigate } from 'react-router-dom';

function AddProductPage() {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      title,
      price: parseInt(price),
      imageUrl,
      artist: "Current Artist" 
    };

    fetch('http://localhost:3001/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    })
    .then(res => res.json())
    .then(product => {
      alert(`Product "${product.title}" listed successfully!`);
      navigate('/marketplace');
    })
    .catch(err => console.error("Error listing product:", err));
  };

  return (
    <div className="container" style={{ paddingTop: '50px' }}>
      <div className="form-container">
        <h1>List a New Item for Sale</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Product Title</label>
            <input 
              type="text" 
              className="form-input" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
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
              value={imageUrl} 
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