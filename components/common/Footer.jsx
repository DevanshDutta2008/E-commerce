import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#333',
      color: '#fff',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem 1rem'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>ShopHub</h3>
            <p style={{ color: '#ccc' }}>Your one-stop shop for everything</p>
          </div>
          
          <div>
            <h4>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><Link to="/" style={{ color: '#ccc', textDecoration: 'none' }}>Home</Link></li>
              <li><Link to="/products" style={{ color: '#ccc', textDecoration: 'none' }}>Products</Link></li>
              <li><Link to="/cart" style={{ color: '#ccc', textDecoration: 'none' }}>Cart</Link></li>
              <li><Link to="/wishlist" style={{ color: '#ccc', textDecoration: 'none' }}>Wishlist</Link></li>
            </ul>
          </div>
          
          <div>
            <h4>Contact</h4>
            <p style={{ color: '#ccc' }}>Email: support@shophub.com</p>
            <p style={{ color: '#ccc' }}>Phone: +1 234 567 890</p>
          </div>
        </div>
        
        <div style={{
          textAlign: 'center',
          paddingTop: '2rem',
          borderTop: '1px solid #555',
          color: '#ccc'
        }}>
          <p>&copy; 2024 ShopHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
