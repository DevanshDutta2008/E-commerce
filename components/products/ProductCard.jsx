import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaHeart, FaRegHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice, truncateText } from '../../utils/helpers';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleWishlistToggle = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <motion.div
      style={{
        backgroundColor: '#fff',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
    >
      <Link to={`/products/${product.id}`}>
        <div style={{
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          height: '200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img src={product.image} alt={product.title} style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain'
          }} />
        </div>
      </Link>
      
      <div style={{ padding: '1rem' }}>
        <Link to={`/products/${product.id}`} style={{
          fontSize: '1rem',
          fontWeight: '600',
          color: '#333',
          textDecoration: 'none',
          display: 'block',
          marginBottom: '0.5rem'
        }}>
          {truncateText(product.title, 50)}
        </Link>

        <div style={{
          fontSize: '0.875rem',
          color: '#666',
          marginBottom: '0.5rem',
          textTransform: 'capitalize'
        }}>
          {product.category}
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.25rem',
          marginBottom: '0.5rem'
        }}>
          <FaStar style={{ color: '#ffc107' }} />
          <span>{product.rating.rate}</span>
          <span style={{ fontSize: '0.875rem', color: '#666' }}>({product.rating.count})</span>
        </div>

        <div style={{
          fontSize: '1.25rem',
          fontWeight: 'bold',
          color: '#007bff',
          marginBottom: '1rem'
        }}>
          {formatPrice(product.price)}
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={handleAddToCart} style={{
            flex: 1,
            padding: '0.5rem',
            backgroundColor: '#007bff',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}>
            <FaShoppingCart /> Add to Cart
          </button>
          <button onClick={handleWishlistToggle} style={{
            padding: '0.5rem',
            backgroundColor: '#f8f9fa',
            color: '#dc3545',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            {isInWishlist(product.id) ? <FaHeart /> : <FaRegHeart />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
