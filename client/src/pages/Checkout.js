import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { orderService } from '../services/orderService';
import CheckoutForm from '../components/Checkout/CheckoutForm';
import CartSummary from '../components/Cart/CartSummary';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import { toast } from 'react-toastify';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart, getTotalPrice } = useCart();
  const [loading, setLoading] = useState(false);

  const handleOrderSubmit = async (orderData) => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setLoading(true);
    try {
      const result = await orderService.createOrder(orderData);
      
      if (result.success) {
        toast.success('Order placed successfully!');
        clearCart();
        navigate('/orders', { 
          state: { 
            newOrder: result.order,
            message: 'Your order has been placed successfully!' 
          }
        });
      }
    } catch (error) {
      console.error('Order creation error:', error);
      toast.error(error.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="checkout-empty">
            <div className="checkout-empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some items to your cart before proceeding to checkout.</p>
            <button 
              onClick={() => navigate('/products')}
              className="btn btn-primary"
            >
              Shop Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="checkout-page">
        <div className="container">
          <LoadingSpinner text="Processing your order..." />
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Checkout</h1>
          <p className="page-subtitle">
            Complete your order and get your items delivered to your room
          </p>
        </div>
      </div>

      <div className="container">
        <div className="checkout-content">
          <div className="checkout-main">
            <CheckoutForm 
              onSubmit={handleOrderSubmit}
              loading={loading}
            />
          </div>

          <div className="checkout-sidebar">
            <CartSummary showCheckoutButton={false} />
            
            <div className="order-items-preview">
              <h3>Order Items</h3>
              <div className="items-list">
                {cartItems.map(item => (
                  <div key={item.id} className="item-preview">
                    <div className="item-image">{item.image || '📦'}</div>
                    <div className="item-info">
                      <div className="item-name">{item.name}</div>
                      <div className="item-quantity">Qty: {item.quantity}</div>
                    </div>
                    <div className="item-total">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
