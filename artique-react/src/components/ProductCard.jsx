// src/components/ProductCard.jsx

import React from 'react';

// Notice we receive `props` as an argument.
// We can destructure it to get the data we need.
function ProductCard({ imageUrl, title, artist, price, animationDelay }) {
  // Key differences from HTML:
  // - 'class' becomes 'className'
  // - inline 'style' is an object, e.g., style={{ animationDelay }}
  return (
    <div className="product-card" style={{ animationDelay }}>
      <img src={imageUrl} alt={title} className="product-image" />
      <div className="product-info">
        <h3 className="product-title">{title}</h3>
        <p className="product-artist">Artist: {artist}</p>
        <div className="product-footer">
          <span className="product-price">₹{price}</span>
          <button className="buy-btn">Buy Now</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;