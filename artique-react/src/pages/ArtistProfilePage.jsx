// src/pages/ArtistProfilePage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import Navbar from '../components/Navbar';
import ProfileHeader from '../components/ProfileHeader';
import '../assets/ArtistProfile.css';

function ArtistProfilePage() {
  const { artistId } = useParams();
  const { currentUser, login } = useAuth();
  const navigate = useNavigate();

  const [artist, setArtist] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState('shopItems');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3001/artists/${artistId}`)
      .then(res => {
        if (!res.ok) throw new Error('Artist not found');
        return res.json();
      })
      .then(data => {
        setArtist(data);
        if (currentUser && currentUser.following?.includes(artistId)) {
          setIsFollowing(true);
        } else {
          setIsFollowing(false);
        }
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, [artistId, currentUser]);

  const handleFollow = () => {
    if (!currentUser) {
      alert("Please log in to follow artists.");
      navigate('/login');
      return;
    }

    const newFollowingList = isFollowing
      ? currentUser.following.filter(id => id !== artistId)
      : [...(currentUser.following || []), artistId];

    fetch(`http://localhost:3001/users/${currentUser.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ following: newFollowingList }),
    })
    .then(res => res.json())
    .then(updatedUser => {
      const newFollowerCount = isFollowing ? (parseInt(artist.followersCount) || 0) - 1 : (parseInt(artist.followersCount) || 0) + 1;
      fetch(`http://localhost:3001/artists/${artistId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ followersCount: newFollowerCount }),
      });
      login(updatedUser);
      setIsFollowing(!isFollowing);
      setArtist(prev => ({ ...prev, followersCount: newFollowerCount }));
    });
  };

  if (loading) {
    return <><Navbar /><div className="container profile-container">Loading Profile...</div></>;
  }
  if (error) {
    return <><Navbar /><div className="container profile-container">Error: {error.message}</div></>;
  }

  return (
    <>
      <Navbar />
      <div className="container profile-container">
        <ProfileHeader artist={artist} isFollowing={isFollowing} onFollow={handleFollow} />

        <div className="profile-nav-tabs">
          <button 
            className={`profile-tab ${activeTab === 'shopItems' ? 'active' : ''}`}
            onClick={() => setActiveTab('shopItems')}
          >
            🛍️ SHOP
          </button>
          <button 
            className={`profile-tab ${activeTab === 'classes' ? 'active' : ''}`}
            onClick={() => setActiveTab('classes')}
          >
            📚 CLASSES
          </button>
        </div>

        <div className="content-grid" key={activeTab}>
          {activeTab === 'shopItems' && (artist.shopItems ?? []).map(item => (
            <div className="grid-item" key={item.id}>
              <img src={item.imageUrl} alt={item.title} />
              <div className="item-overlay">
                <div className="item-title">{item.title}</div>
                <div className="item-price">₹{item.price}</div>
              </div>
            </div>
          ))}
          {activeTab === 'classes' && (artist.classes ?? []).map(item => (
            <div className="grid-item-text" key={item.id}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default ArtistProfilePage;