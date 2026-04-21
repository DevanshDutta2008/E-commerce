import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{
        textAlign: 'center',
        padding: '4rem 2rem',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        marginBottom: '3rem'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Welcome to ShopHub</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#666' }}>
          Discover amazing products at great prices
        </p>
        <Link to="/products" style={{
          display: 'inline-block',
          padding: '0.75rem 2rem',
          backgroundColor: '#007bff',
          color: '#fff',
          textDecoration: 'none',
          borderRadius: '4px'
        }}>
          Shop Now
        </Link>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem',
        padding: '2rem 0'
      }}>
        <div style={{ textAlign: 'center', padding: '1.5rem', backgroundColor: '#fff', borderRadius: '8px' }}>
          <h3>Free Shipping</h3>
          <p>On orders over $50</p>
        </div>
        <div style={{ textAlign: 'center', padding: '1.5rem', backgroundColor: '#fff', borderRadius: '8px' }}>
          <h3>24/7 Support</h3>
          <p>Always here to help</p>
        </div>
        <div style={{ textAlign: 'center', padding: '1.5rem', backgroundColor: '#fff', borderRadius: '8px' }}>
          <h3>Easy Returns</h3>
          <p>30-day return policy</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Home;
