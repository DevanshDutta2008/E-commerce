import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';

const schema = yup.object({
  fullName: yup.string().required('Full name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  zipCode: yup.string().required('Zip code is required'),
  cardNumber: yup.string().required('Card number is required').min(16, 'Invalid card number'),
  expiryDate: yup.string().required('Expiry date is required'),
  cvv: yup.string().required('CVV is required').min(3, 'Invalid CVV'),
});

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart, getCartTotal } = useCart();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const cartTotal = getCartTotal();
  const tax = cartTotal * 0.1;
  const shipping = cartTotal > 50 ? 0 : 10;
  const grandTotal = cartTotal + tax + shipping;

  const onSubmit = (data) => {
    console.log('Order placed:', data);
    toast.success('Order placed successfully!');
    clearCart();
    navigate('/');
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h1 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Checkout</h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 350px',
        gap: '2rem'
      }}>
        <form onSubmit={handleSubmit(onSubmit)} style={{
          backgroundColor: '#fff',
          padding: '2rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>Shipping Information</h2>
            
            <div style={{ marginBottom: '1rem' }}>
              <label>Full Name</label>
              <input {...register('fullName')} style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                marginTop: '0.25rem'
              }} />
              {errors.fullName && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.fullName.message}</span>}
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label>Email</label>
              <input type="email" {...register('email')} style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                marginTop: '0.25rem'
              }} />
              {errors.email && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.email.message}</span>}
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label>Address</label>
              <input {...register('address')} style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                marginTop: '0.25rem'
              }} />
              {errors.address && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.address.message}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label>City</label>
                <input {...register('city')} style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  marginTop: '0.25rem'
                }} />
                {errors.city && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.city.message}</span>}
              </div>

              <div>
                <label>Zip Code</label>
                <input {...register('zipCode')} style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  marginTop: '0.25rem'
                }} />
                {errors.zipCode && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.zipCode.message}</span>}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>Payment Information</h2>
            
            <div style={{ marginBottom: '1rem' }}>
              <label>Card Number</label>
              <input {...register('cardNumber')} style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                marginTop: '0.25rem'
              }} />
              {errors.cardNumber && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.cardNumber.message}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label>Expiry Date</label>
                <input placeholder="MM/YY" {...register('expiryDate')} style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  marginTop: '0.25rem'
                }} />
                {errors.expiryDate && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.expiryDate.message}</span>}
              </div>

              <div>
                <label>CVV</label>
                <input {...register('cvv')} style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  marginTop: '0.25rem'
                }} />
                {errors.cvv && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.cvv.message}</span>}
              </div>
            </div>
          </div>

          <button type="submit" style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#007bff',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            fontSize: '1rem',
            cursor: 'pointer'
          }}>
            Place Order
          </button>
        </form>

        <div style={{
          backgroundColor: '#fff',
          padding: '2rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          position: 'sticky',
          top: '100px',
          height: 'fit-content'
        }}>
          <h2 style={{ marginBottom: '1rem' }}>Order Summary</h2>
          
          <div style={{ borderBottom: '1px solid #f0f0f0', marginBottom: '1rem', paddingBottom: '1rem' }}>
            {cartItems.map((item) => (
              <div key={item.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.5rem',
                fontSize: '0.875rem',
                color: '#666'
              }}>
                <span>{item.title.substring(0, 30)}...</span>
                <span>x{item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Subtotal:</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Tax:</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Shipping:</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              borderTop: '2px solid #ddd',
              marginTop: '0.5rem',
              paddingTop: '0.5rem',
              fontWeight: 'bold',
              fontSize: '1rem'
            }}>
              <span>Total:</span>
              <span>{formatPrice(grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Checkout;
