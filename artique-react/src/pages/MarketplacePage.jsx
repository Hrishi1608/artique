// src/pages/MarketplacePage.jsx
import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import '../assets/Marketplace.css';

function MarketplacePage() {
  // State for all products fetched from the API
  const [allProducts, setAllProducts] = useState([]);
  
  // State for products that are actually shown after filtering
  const [displayedProducts, setDisplayedProducts] = useState([]);

  // State for loading and error messages
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State to hold the active filter values
  const [filters, setFilters] = useState({
    searchQuery: '',
    categories: [],
    priceRange: 'all',
    location: '',
  });

  // Generic handler to update filters for text inputs, radios, etc.
  const handleFilterChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      // Handle checkboxes for multi-select categories
      setFilters(prevFilters => {
        const newCategories = checked
          ? [...prevFilters.categories, name]
          : prevFilters.categories.filter(cat => cat !== name);
        return { ...prevFilters, categories: newCategories };
      });
    } else {
      // Handle radios, text inputs, etc.
      setFilters(prevFilters => ({
        ...prevFilters,
        [name]: value,
      }));
    }
  };

  // Effect to fetch initial data from the API
  useEffect(() => {
    fetch('http://localhost:3001/products')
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
  }, []); // Empty array means this runs only once on mount

  // Effect to apply filters whenever the filters or the main product list changes
  useEffect(() => {
    let filteredData = [...allProducts];

    // Apply search filter
    if (filters.searchQuery) {
      filteredData = filteredData.filter(product =>
        product.title.toLowerCase().includes(filters.searchQuery.toLowerCase())
      );
    }

    // Apply category filter
    if (filters.categories.length > 0) {
      filteredData = filteredData.filter(product =>
        filters.categories.includes(product.category)
      );
    }

    // Apply price filter
    switch (filters.priceRange) {
      case 'under2000':
        filteredData = filteredData.filter(product => product.price < 2000);
        break;
      case '2000-5000':
        filteredData = filteredData.filter(product => product.price >= 2000 && product.price <= 5000);
        break;
      case 'above5000':
        filteredData = filteredData.filter(product => product.price > 5000);
        break;
      default:
        break;
    }

    setDisplayedProducts(filteredData);
  }, [filters, allProducts]);

  // Handle loading and error states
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
          </div>
          <div className="products-grid">
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                imageUrl={product.imageUrl}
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