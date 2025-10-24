// src/pages/GuestPage.jsx
import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ArtistCard from '../components/ArtistCard';
import SignUpModal from '../components/SignUpModal';
import { Link } from 'react-router-dom'; // Import Link
import '../assets/guestPage.css';

function GuestPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3001/artists')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch artists');
        return res.json();
      })
      .then(data => {
        setArtists(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
        console.error("Error fetching artists:", err);
      });
  }, []);

  if (error) return <div>Error loading artists: {error.message}</div>;

  return (
    <div className="glass-container">
      <Navbar onSignUpClick={() => setIsModalOpen(true)} />

      <div className="hero">
        <h1>A home for every artist.</h1>
        <p>Showcase. Sell. Teach. Inspire.</p>
        <div className="categories-tabs">
          {/* Add your category tabs here as per design */}
          <button className="category-tab active">Music</button>
          <button className="category-tab">Art</button>
          <button className="category-tab">Photography</button>
          <button className="category-tab">Digital</button>
          <button className="category-tab">Dance</button>
        </div>
      </div>

      <h2 className="section-title">Featured Artists</h2>
      <div className="artists-grid">
        {loading ? (
          <p>Loading artists...</p>
        ) : (
          artists.map(artist => (
            <Link to={`/artist/${artist.id}`} key={artist.id}>
                <ArtistCard artist={artist} />
            </Link>
          ))
        )}
      </div>

      {isModalOpen && <SignUpModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}

export default GuestPage;