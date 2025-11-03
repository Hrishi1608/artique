// src/pages/MarketplacePage.jsx
import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import '../assets/Marketplace.css';

// --- 1. IMPORT YOUR HOOKS ---
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom'; // 👈 IMPORT LINK

function MarketplacePage() {
  // --- 2. SETUP AUTH AND NAVIGATION ---
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // (All your state and filter logic remains unchanged)
  const [allProducts, setAllProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    searchQuery: '',
    categories: [],
    priceRange: 'all',
    location: '',
  });
  const handleFilterChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFilters(prevFilters => {
        const newCategories = checked
          ? [...prevFilters.categories, name]
          : prevFilters.categories.filter(cat => cat !== name);
        return { ...prevFilters, categories: newCategories };
      });
    } else {
      setFilters(prevFilters => ({
        ...prevFilters,
        [name]: value,
      }));
    }
  };
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  useEffect(() => {
    fetch('http://localhost:8000/api/products')
      .then(response => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then(data => {
        setAllProducts(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, []); 
  useEffect(() => {
    let filteredData = [...allProducts];
    if (filters.searchQuery) {
      filteredData = filteredData.filter(product =>
        product.title.toLowerCase().includes(filters.searchQuery.toLowerCase())
      );
    }
    // (rest of your filter logic is unchanged)
    // ...
    setDisplayedProducts(filteredData);
  }, [filters, allProducts]);

  if (loading) {
    return <div>Loading amazing art...</div>;
  }
  if (error) {
    return <div>Error: {error.message}</div>;
  }

  // --- Main Component JSX ---
  return (
    <>
      <Navbar />
      <div className="container">
        <Sidebar 
          filters={filters} 
          handleFilterChange={handleFilterChange} 
        />
        <main className="main-content">
          <div className="search-bar">
            <div className="search-wrapper">
              <span className="search-icon">🔍</span>
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search by title..."
                name="searchQuery"
                value={filters.searchQuery}
                onChange={handleFilterChange}
              />
            </div>
            
            {/* --- 👇 UPDATED THIS SECTION --- */}
            {user && (
              <div style={{ display: 'flex', gap: '10px' }}>
                <Link to={`/artist/${user.id}`}>
                  <button 
                    className="btn-submit" 
                    style={{minWidth: '100px'}}
                  >
                    My Profile
                  </button>
                </Link>
                <button 
                  onClick={handleLogout} 
                  className="btn-submit" 
                  style={{minWidth: '120px', background: '#555'}}
                >
                  Logout ({user.username})
                </button>
              </div>
            )}
            {/* --- END OF UPDATE --- */}
          </div>
          
          <div className="products-grid">
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                imageUrl={
                  product.imageUrl.startsWith('http') 
                    ? product.imageUrl 
                    : `http://localhost:8000/${product.imageUrl}`
                }
                title={product.title}
                artist={product.artist}
                price={product.price}
              />
            ))}
          </div>
        </main>
      </div>
    </>
  );
}

export default MarketplacePage;