import React from 'react';
import { SORT_OPTIONS } from '../../utils/constants';

const ProductSort = ({ currentSort, onSortChange }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <label style={{ fontSize: '0.875rem', color: '#666' }}>Sort by:</label>
      <select
        value={currentSort}
        onChange={(e) => onSortChange(e.target.value)}
        style={{
          padding: '0.5rem',
          border: '1px solid #ddd',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        {SORT_OPTIONS.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProductSort;
