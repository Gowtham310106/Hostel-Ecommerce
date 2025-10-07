import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { formatCurrency } from '../../utils/helpers';
import './CartSummary.css';

const CartSummary = ({ showCheckoutButton = true }) => {
  const { cartItems, getTotalItems, getTotalPrice } = useCart();

  const subtotal = getTotalPrice();
  const deliveryFee = subtotal > 100 ? 0 : 10; // Free delivery above ₹100
  const total = subtotal + deliveryFee;

  if (cartItems.length === 0) {
    return null;
  }

  return (
    <div className="cart-summary">
      <h3 className="cart-summary-title">Order Summary</h3>

      <div className="summary-details">
        <div className="summary-row">
          <span>Items ({getTotalItems()})</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>

        <div className="summary-row">
          <span>Delivery Fee</span>
          <span>
            {deliveryFee === 0 ? (
              <span className="free-delivery">FREE</span>
            ) : (
              formatCurrency(deliveryFee)
            )}
          </span>
        </div>

        {subtotal < 100 && (
          <div className="delivery-notice">
            Add {formatCurrency(100 - subtotal)} more for free delivery!
          </div>
        )}

        <div className="summary-divider"></div>

        <div className="summary-total">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>

      {showCheckoutButton && (
        <div className="summary-actions">
          <Link to="/checkout" className="btn btn-primary btn-full-width checkout-btn">
            Proceed to Checkout
          </Link>
          <Link to="/products" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      )}

      <div className="summary-features">
        <div className="feature-item">
          <span className="feature-icon">🚚</span>
          <span>Fast delivery to your room</span>
        </div>
        <div className="feature-item">
          <span className="feature-icon">💳</span>
          <span>Secure payment options</span>
        </div>
        <div className="feature-item">
          <span className="feature-icon">📱</span>
          <span>Order tracking available</span>
        </div>
      </div>
    </div>
  );
};

export default CartSummary;
