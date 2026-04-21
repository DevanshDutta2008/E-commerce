import React from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/helpers';

const CartSummary = ({ subtotal, tax, shipping, total }) => {
  return (
    <div style={{
      backgroundColor: '#fff',
      padding: '1.5rem',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: '100px'
    }}>
      <h3 style={{ marginBottom: '1rem' }}>Order Summary</h3>
      
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
          <span>Subtotal:</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
          <span>Tax (10%):</span>
          <span>{formatPrice(tax)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
          <span>Shipping:</span>
          <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '0.5rem 0',
          borderTop: '2px solid #ddd',
          marginTop: '0.5rem',
          paddingTop: '0.5rem',
          fontWeight: 'bold',
          fontSize: '1.1rem'
        }}>
          <span>Total:</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>
      
      <Link to="/checkout" style={{
        display: 'block',
        width: '100%',
        padding: '0.75rem',
        backgroundColor: '#007bff',
        color: '#fff',
        textAlign: 'center',
        textDecoration: 'none',
        borderRadius: '4px'
      }}>
        Proceed to Checkout
      </Link>
    </div>
  );
};

export default CartSummary;
