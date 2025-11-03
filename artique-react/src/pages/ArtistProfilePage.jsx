// src/pages/ArtistProfilePage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard'; // 👈 Reusing your product card
import '../assets/ArtistProfile.css'; // Assuming you have this CSS

function ArtistProfilePage() {
  const { artistId } = useParams();
  const { user } = useAuth(); // Changed from currentUser
  const navigate = useNavigate();

  const [artist, setArtist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // We are simplifying this for now. The follow logic was complex
  // and tied to the old json-server. We can add it back later.
  // const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    // 👈 1. FETCH FROM YOUR NEW BACKEND ENDPOINT
    fetch(`http://localhost:8000/api/artists/${artistId}`)
      .then(res => {
        if (!res.ok) throw new Error('Artist not found');
        return res.json();
      })
      .then(data => {
        setArtist(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, [artistId]); // Re-fetch if the artistId in the URL changes

  // We can add a simplified follow button back later.
  // For now, we'll just display the profile.

  if (loading) {
    return <><Navbar /><div className="container profile-container">Loading Profile...</div></>;
  }
  if (error) {
    return <><Navbar /><div className="container profile-container">Error: {error.message}</div></>;
  }
  if (!artist) {
    return <><Navbar /><div className="container profile-container">Artist not found.</div></>;
  }

  return (
    <>
      <Navbar />
      <div className="container profile-container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* --- 2. UPDATED HEADER TO USE NEW DATA --- */}
        <header className="profile-header" style={{ textAlign: 'center', color: 'black', padding: '20px' }}>
          <img 
            src={`http://localhost:8000/${artist.profile_pic_url}`} 
            alt={artist.username}
            style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', border: '4px solid white' }}
          />
          <h1 style={{ margin: '10px 0' }}>{artist.username}</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
            {artist.about_me}
          </p>
          {/* We can add a follow button here later */}
        </header>

        {/* --- 3. UPDATED TABS & CONTENT --- */}
        <div className="profile-nav-tabs">
          <button className="profile-tab active">
            🛍️ SHOP
          </button>
          {/* We can add a 'Classes' tab back when we build that feature */}
        </div>

        <div className="products-grid" key="shopItems">
          {artist.products.length > 0 ? (
            artist.products.map(product => (
              <ProductCard
                key={product.id}
                title={product.title}
                artist={artist.username}
                price={product.price}
                imageUrl={
                  product.imageUrl.startsWith('http') 
                    ? product.imageUrl 
                    : `http://localhost:8000/${product.imageUrl}`
                }
              />
            ))
          ) : (
            <p style={{ color: 'black', textAlign: 'center' }}>
              This artist hasn't listed any products yet.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default ArtistProfilePage;