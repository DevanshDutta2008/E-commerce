import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaHeart, FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { getCartCount } = useCart();
  const { wishlistItems } = useWishlist();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  const cartCount = getCartCount();
  const wishlistCount = wishlistItems.length;

  return (
    <nav style={{
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: '#007bff',
          textDecoration: 'none'
        }}>
          ShopHub
        </Link>

        <div style={{ display: 'none', fontSize: '1.5rem', cursor: 'pointer' }} 
             className="menu-icon"
             onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2rem'
        }} className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '1rem'
              }}
            />
            <button type="submit" style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              <FaSearch />
            </button>
          </form>

          <ul style={{
            display: 'flex',
            listStyle: 'none',
            gap: '1.5rem',
            margin: 0,
            padding: 0
          }}>
            <li><Link to="/" style={{ color: '#333', textDecoration: 'none' }}>Home</Link></li>
            <li><Link to="/products" style={{ color: '#333', textDecoration: 'none' }}>Products</Link></li>
            <li>
              <Link to="/wishlist" style={{ color: '#333', textDecoration: 'none', position: 'relative' }}>
                <FaHeart />
                {wishlistCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '-8px',
                    right: '-12px',
                    backgroundColor: '#dc3545',
                    color: '#fff',
                    borderRadius: '50%',
                    padding: '2px 6px',
                    fontSize: '0.75rem'
                  }}>{wishlistCount}</span>
                )}
              </Link>
            </li>
            <li>
              <Link to="/cart" style={{ color: '#333', textDecoration: 'none', position: 'relative' }}>
                <FaShoppingCart />
                {cartCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '-8px',
                    right: '-12px',
                    backgroundColor: '#dc3545',
                    color: '#fff',
                    borderRadius: '50%',
                    padding: '2px 6px',
                    fontSize: '0.75rem'
                  }}>{cartCount}</span>
                )}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .menu-icon {
            display: block !important;
          }
          .nav-menu {
            display: none !important;
          }
          .nav-menu.active {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background-color: #fff;
            padding: 1rem;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          .nav-menu form {
            width: 100%;
            margin-bottom: 1rem;
          }
          .nav-menu ul {
            flex-direction: column;
            align-items: center;
            width: 100%;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
