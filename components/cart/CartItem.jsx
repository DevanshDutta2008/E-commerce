import React from 'react';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import { formatPrice, truncateText } from '../../utils/helpers';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div style={{
      display: 'flex',
      gap: '1rem',
      padding: '1rem',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      marginBottom: '1rem',
      alignItems: 'center'
    }}>
      <div style={{
        width: '100px',
        height: '100px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa',
        borderRadius: '4px'
      }}>
        <img src={item.image} alt={item.title} style={{
          maxWidth: '80px',
          maxHeight: '80px',
          objectFit: 'contain'
        }} />
      </div>
      
      <div style={{ flex: 1 }}>
        <h3 style={{ marginBottom: '0.5rem' }}>{truncateText(item.title, 60)}</h3>
        <p style={{ color: '#007bff', marginBottom: '0.5rem' }}>{formatPrice(item.price)}</p>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            style={{
              padding: '0.25rem 0.5rem',
              backgroundColor: '#f8f9fa',
              border: '1px solid #ddd',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            <FaMinus />
          </button>
          <span style={{ minWidth: '30px', textAlign: 'center' }}>{item.quantity}</span>
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            style={{
              padding: '0.25rem 0.5rem',
              backgroundColor: '#f8f9fa',
              border: '1px solid #ddd',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            <FaPlus />
          </button>
        </div>
        
        <div style={{ fontWeight: '600' }}>
          Total: {formatPrice(item.price * item.quantity)}
        </div>
      </div>
      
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
  );
};

export default CartItem;
