// src/components/ArtistCard.jsx
import React from 'react';

function ArtistCard({ artist }) {
  if (!artist) {
    return null; 
  }

  return (
    <div className="artist-card">
      <div className="artist-image-container">
        <img src={artist.avatarUrl} alt={artist.name} className="artist-image" />
        <div className="artist-badge">{artist.badge || '🎨'}</div>
      </div>
      <div className="artist-info">
        <h3 className="artist-category">{artist.category || 'Artist'}</h3>
        <p className="artist-status">{artist.name}</p>
      </div>
    </div>
  );
}

export default ArtistCard;