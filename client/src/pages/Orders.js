import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { orderService } from '../services/orderService';
import { formatCurrency, formatDateTime, getOrderStatusColor } from '../utils/helpers';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import { toast } from 'react-toastify';
import './Orders.css';

const Orders = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    loadOrders();
    
    // Show success message if redirected from checkout
    if (location.state?.message) {
      toast.success(location.state.message);
    }
  }, [location.state]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const result = await orderService.getUserOrders(user.id);
      setOrders(result.orders || []);
    } catch (error) {
      console.error('Error loading orders:', error);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    try {
      await orderService.cancelOrder(orderId);
      toast.success('Order cancelled successfully');
      loadOrders();
    } catch (error) {
      console.error('Error cancelling order:', error);
      toast.error('Failed to cancel order');
    }
  };

  const OrderCard = ({ order }) => (
    <div className="order-card">
      <div className="order-header">
        <div className="order-id">Order #{order.id}</div>
        <div 
          className="order-status"
          style={{ 
            backgroundColor: getOrderStatusColor(order.status) + '20',
            color: getOrderStatusColor(order.status)
          }}
        >
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </div>
      </div>

      <div className="order-meta">
        <div className="order-date">
          {formatDateTime(order.created_at)}
        </div>
        <div className="order-total">
          {formatCurrency(order.total_amount)}
        </div>
      </div>

      <div className="order-delivery">
        <span className="delivery-icon">🏠</span>
        <span>Delivery to Room {order.delivery_room}, Block {order.delivery_block}</span>
      </div>

      <div className="order-items">
        <div className="items-summary">
          {order.items?.slice(0, 2).map((item, index) => (
            <div key={index} className="item-summary">
              <span className="item-emoji">{item.image || '📦'}</span>
              <span className="item-name">{item.name}</span>
              <span className="item-quantity">×{item.quantity}</span>
            </div>
          ))}
          {order.items?.length > 2 && (
            <div className="more-items">
              +{order.items.length - 2} more items
            </div>
          )}
        </div>
      </div>

      <div className="order-actions">
        <button 
          className="btn btn-outline btn-sm"
          onClick={() => setSelectedOrder(order)}
        >
          View Details
        </button>
        {order.status === 'pending' && (
          <button 
            className="btn btn-danger btn-sm"
            onClick={() => handleCancelOrder(order.id)}
          >
            Cancel Order
          </button>
        )}
      </div>
    </div>
  );

  const OrderModal = ({ order, onClose }) => (
    <div className="order-modal-overlay" onClick={onClose}>
      <div className="order-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Order #{order.id}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-content">
          <div className="order-details">
            <div className="detail-row">
              <span className="detail-label">Status:</span>
              <span 
                className="detail-value order-status"
                style={{ 
                  backgroundColor: getOrderStatusColor(order.status) + '20',
                  color: getOrderStatusColor(order.status)
                }}
              >
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Order Date:</span>
              <span className="detail-value">{formatDateTime(order.created_at)}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Delivery Address:</span>
              <span className="detail-value">Room {order.delivery_room}, Block {order.delivery_block}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Payment Method:</span>
              <span className="detail-value">{order.payment_method}</span>
            </div>
          </div>

          <div className="order-items-detailed">
            <h4>Order Items</h4>
            {order.items?.map((item, index) => (
              <div key={index} className="item-detailed">
                <div className="item-image">{item.image || '📦'}</div>
                <div className="item-info">
                  <div className="item-name">{item.name}</div>
                  <div className="item-price">{formatCurrency(item.price)} each</div>
                </div>
                <div className="item-quantity">Qty: {item.quantity}</div>
                <div className="item-subtotal">{formatCurrency(item.subtotal)}</div>
              </div>
            ))}
          </div>

          <div className="order-summary">
            <div className="summary-row">
              <span>Total Amount:</span>
              <span className="total-amount">{formatCurrency(order.total_amount)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return <LoadingSpinner text="Loading your orders..." />;
  }

  return (
    <div className="orders-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">My Orders</h1>
          <p className="page-subtitle">
            Track and manage your order history
          </p>
        </div>
      </div>

      <div className="container">
        {orders.length === 0 ? (
          <div className="orders-empty">
            <div className="orders-empty-icon">📦</div>
            <h2>No orders yet</h2>
            <p>You haven't placed any orders. Start shopping to see your orders here.</p>
            <a href="/products" className="btn btn-primary">
              Start Shopping
            </a>
          </div>
        ) : (
          <div className="orders-grid">
            {orders.map(order => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>

      {selectedOrder && (
        <OrderModal 
          order={selectedOrder} 
          onClose={() => setSelectedOrder(null)} 
        />
      )}
    </div>
  );
};

export default Orders;
