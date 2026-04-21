import React from 'react';
import { PRICE_RANGES } from '../../utils/constants';

const ProductFilters = ({ categories, currentFilters, onFilterChange }) => {
  const handleCategoryChange = (category) => {
    onFilterChange({ category });
  };

  const handlePriceRangeChange = (priceRange) => {
    onFilterChange({ priceRange });
  };

  return (
    <div style={{
      backgroundColor: '#fff',
      padding: '1rem',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Categories</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              style={{
                padding: '0.5rem',
                textAlign: 'left',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: currentFilters.category === category ? '#007bff' : '#666',
                fontWeight: currentFilters.category === category ? '600' : 'normal'
              }}
            >
              {category === 'all' ? 'All Products' : category}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '1rem' }}>Price Range</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {PRICE_RANGES.map(range => (
            <button
              key={range.value}
              onClick={() => handlePriceRangeChange(range.value)}
              style={{
                padding: '0.5rem',
                textAlign: 'left',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: currentFilters.priceRange === range.value ? '#007bff' : '#666',
                fontWeight: currentFilters.priceRange === range.value ? '600' : 'normal'
              }}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;
