import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, clearCart, getCartTotal } = useCart();

  const cartTotal = getCartTotal();
  const tax = cartTotal * 0.1;
  const shipping = cartTotal > 50 ? 0 : 10;
  const grandTotal = cartTotal + tax + shipping;

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: '#fff', borderRadius: '8px' }}>
        <FaShoppingCart style={{ fontSize: '4rem', color: '#ccc', marginBottom: '1rem' }} />
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added any items to your cart yet.</p>
        <Link to="/products" style={{
          display: 'inline-block',
          marginTop: '1rem',
          padding: '0.75rem 2rem',
          backgroundColor: '#007bff',
          color: '#fff',
          textDecoration: 'none',
          borderRadius: '4px'
        }}>
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <button onClick={() => navigate(-1)} style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#f8f9fa',
          border: '1px solid #ddd',
          borderRadius: '4px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <FaArrowLeft /> Continue Shopping
        </button>
        <h1 style={{ fontSize: '1.5rem' }}>Shopping Cart</h1>
        <button onClick={clearCart} style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#dc3545',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <FaTrash /> Clear Cart
        </button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 350px',
        gap: '2rem'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </div>

        <div>
          <CartSummary
            subtotal={cartTotal}
            tax={tax}
            shipping={shipping}
            total={grandTotal}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Cart;
