import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import CartItem from '../components/Cart/CartItem';
import CartSummary from '../components/Cart/CartSummary';
import './Cart.css';

const Cart = () => {
  const { cartItems, clearCart } = useCart();

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      clearCart();
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <Link to="/products" className="btn btn-primary">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Shopping Cart</h1>
          <p className="page-subtitle">
            Review your items and proceed to checkout
          </p>
        </div>
      </div>

      <div className="container">
        <div className="cart-content">
          <div className="cart-main">
            <div className="cart-header">
              <h2>Your Items ({cartItems.length})</h2>
              <button 
                onClick={handleClearCart}
                className="btn btn-outline btn-sm clear-cart-btn"
              >
                Clear Cart
              </button>
            </div>

            <div className="cart-items">
              {cartItems.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div className="cart-sidebar">
            <CartSummary />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
