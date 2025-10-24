// src/components/Sidebar.jsx
import React from 'react';

function Sidebar({ filters, handleFilterChange }) {
  return (
    <aside className="sidebar">
      <div className="filter-title">🎨 Filters</div>

      <div className="filter-section">
        <div className="filter-heading">Category <span>▼</span></div>
        <div className="filter-options">
          {['Paintings', 'Crafts', 'Sculptures'].map(category => (
            <div className="filter-option" key={category}>
              <input 
                type="checkbox" 
                id={category.toLowerCase()} 
                name={category} 
                onChange={handleFilterChange} 
                checked={filters.categories.includes(category)}
              />
              <label htmlFor={category.toLowerCase()}>{category}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-heading">Price Range <span>▼</span></div>
        <div className="filter-options">
          {[
            { value: 'all', label: 'All' },
            { value: 'under2000', label: 'Under ₹2000' },
            { value: '2000-5000', label: '₹2000 - ₹5000' },
            { value: 'above5000', label: 'Above ₹5000' }
          ].map(price => (
            <div className="filter-option" key={price.value}>
              <input 
                type="radio" 
                name="priceRange" 
                id={price.value} 
                value={price.value}
                onChange={handleFilterChange}
                checked={filters.priceRange === price.value}
              />
              <label htmlFor={price.value}>{price.label}</label>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;