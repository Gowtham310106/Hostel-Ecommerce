import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { getTotalItems } = useCart();
  const location = useLocation();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setShowMobileMenu(false);
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            🏫 Hostel Mart
          </Link>

          <div className="navbar-menu">
            <ul className="navbar-links">
              <li>
                <Link 
                  to="/" 
                  className={isActive('/') ? 'active' : ''}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/products" 
                  className={isActive('/products') ? 'active' : ''}
                >
                  Products
                </Link>
              </li>
              <li>
                <Link 
                  to="/orders" 
                  className={isActive('/orders') ? 'active' : ''}
                >
                  Orders
                </Link>
              </li>
              {isAdmin && (
                <li>
                  <Link 
                    to="/admin" 
                    className={isActive('/admin') ? 'active' : ''}
                  >
                    Admin
                  </Link>
                </li>
              )}
            </ul>

            <div className="navbar-user">
              <Link to="/cart" className="cart-icon">
                🛒
                {getTotalItems() > 0 && (
                  <span className="cart-count">{getTotalItems()}</span>
                )}
              </Link>
              
              <div className="user-menu">
                <Link to="/profile" className="user-name">
                  {user.name}
                </Link>
                <button onClick={handleLogout} className="btn btn-sm btn-outline">
                  Logout
                </button>
              </div>
            </div>

            <button 
              className="mobile-menu-btn"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              ☰
            </button>
          </div>
        </div>

        {showMobileMenu && (
          <div className="mobile-menu">
            <Link to="/" onClick={() => setShowMobileMenu(false)}>Home</Link>
            <Link to="/products" onClick={() => setShowMobileMenu(false)}>Products</Link>
            <Link to="/orders" onClick={() => setShowMobileMenu(false)}>Orders</Link>
            <Link to="/cart" onClick={() => setShowMobileMenu(false)}>Cart ({getTotalItems()})</Link>
            {isAdmin && (
              <Link to="/admin" onClick={() => setShowMobileMenu(false)}>Admin</Link>
            )}
            <Link to="/profile" onClick={() => setShowMobileMenu(false)}>Profile</Link>
            <button onClick={handleLogout} className="btn btn-sm btn-danger">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
