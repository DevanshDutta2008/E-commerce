import React from 'react';
import { Link } from 'react-router-dom';
import { FaTrash, FaShoppingCart } from 'react-icons/fa';
import { formatPrice, truncateText } from '../../utils/helpers';

const WishlistItem = ({ item, onRemove, onAddToCart }) => {
  return (
    <div style={{
      display: 'flex',
      gap: '1rem',
      padding: '1rem',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      marginBottom: '1rem'
    }}>
      <Link to={`/products/${item.id}`} style={{ textDecoration: 'none' }}>
        <div style={{
          width: '120px',
          height: '120px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px'
        }}>
          <img src={item.image} alt={item.title} style={{
            maxWidth: '100px',
            maxHeight: '100px',
            objectFit: 'contain'
          }} />
        </div>
      </Link>
      
      <div style={{ flex: 1 }}>
        <Link to={`/products/${item.id}`} style={{
          fontSize: '1rem',
          fontWeight: '600',
          color: '#333',
          textDecoration: 'none',
          display: 'block',
          marginBottom: '0.5rem'
        }}>
          {truncateText(item.title, 60)}
        </Link>
        <p style={{ color: '#007bff', marginBottom: '0.25rem' }}>{formatPrice(item.price)}</p>
        <p style={{ color: '#666', marginBottom: '0.5rem' }}>Rating: {item.rating.rate}/5</p>
        
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => onAddToCart(item)} style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#007bff',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <FaShoppingCart /> Add to Cart
          </button>
          <button onClick={() => onRemove(item.id)} style={{
            padding: '0.5rem',
            backgroundColor: '#dc3545',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WishlistItem;
