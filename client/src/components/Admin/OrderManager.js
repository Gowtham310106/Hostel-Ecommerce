import React, { useState, useEffect } from 'react';
import { formatCurrency, formatDateTime, getOrderStatusColor } from '../../../utils/helpers';
import LoadingSpinner from '../../LoadingSpinner/LoadingSpinner';
import { toast } from 'react-toastify';
import './OrderManager.css';

const OrderManager = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: 'all',
    block: 'all',
    date: ''
  });
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    loadOrders();
  }, [filters]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        const mockOrders = [
          {
            id: 1001,
            customer_name: 'Priya Sharma',
            phone: '9876543211',
            email: 'priya.sharma@student.com',
            delivery_room: 'A-101',
            delivery_block: 'A',
            total_amount: 95,
            status: 'pending',
            payment_method: 'UPI',
            created_at: new Date().toISOString(),
            items: [
              { name: 'Maggi Noodles', quantity: 2, price: 15 },
              { name: 'A4 Notebook', quantity: 1, price: 60 }
            ]
          },
          {
            id: 1002,
            customer_name: 'Rahul Kumar',
            phone: '9876543212',
            email: 'rahul.kumar@student.com',
            delivery_room: 'C-205',
            delivery_block: 'C',
            total_amount: 255,
            status: 'processing',
            payment_method: 'Credit Card',
            created_at: new Date(Date.now() - 86400000).toISOString(),
            items: [
              { name: 'Head & Shoulders Shampoo', quantity: 1, price: 180 },
              { name: 'Ballpoint Pen Set', quantity: 1, price: 25 }
            ]
          }
        ];
        setOrders(mockOrders);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error loading orders:', error);
      toast.error('Failed to load orders');
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      // Simulate API call
      setOrders(prev => prev.map(order => 
        order.id === orderId 
          ? { ...order, status: newStatus }
          : order
      ));
      toast.success('Order status updated successfully');
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };

  const handleExportOrders = async () => {
    try {
      // Simulate Excel export
      const csvContent = "data:text/csv;charset=utf-8," 
        + "Order ID,Customer,Phone,Room,Block,Total,Status,Date\n"
        + orders.map(order => 
            `${order.id},${order.customer_name},${order.phone},${order.delivery_room},${order.delivery_block},${order.total_amount},${order.status},${new Date(order.created_at).toLocaleDateString()}`
          ).join("\n");

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `orders_${new Date().toISOString().split('T')}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Orders exported successfully');
    } catch (error) {
      toast.error('Failed to export orders');
    }
  };

  const filteredOrders = orders.filter(order => {
    if (filters.status !== 'all' && order.status !== filters.status) return false;
    if (filters.block !== 'all' && order.delivery_block !== filters.block) return false;
    if (filters.date && !order.created_at.startsWith(filters.date)) return false;
    return true;
  });

  if (loading) {
    return <LoadingSpinner text="Loading orders..." />;
  }

  return (
    <div className="order-manager">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Order Management</h2>
        <div className="admin-actions">
          <button 
            onClick={handleExportOrders}
            className="btn btn-outline btn-sm"
          >
            📊 Export to Excel
          </button>
        </div>
      </div>

      <div className="admin-filters">
        <div className="admin-filter-group">
          <label className="admin-filter-label">Status</label>
          <select
            className="admin-filter-select"
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="admin-filter-group">
          <label className="admin-filter-label">Hostel Block</label>
          <select
            className="admin-filter-select"
            value={filters.block}
            onChange={(e) => setFilters(prev => ({ ...prev, block: e.target.value }))}
          >
            <option value="all">All Blocks</option>
            <option value="A">Block A (Girls)</option>
            <option value="B">Block B (Girls)</option>
            <option value="C">Block C (Boys)</option>
            <option value="D">Block D (Boys)</option>
          </select>
        </div>

        <div className="admin-filter-group">
          <label className="admin-filter-label">Date</label>
          <input
            type="date"
            className="admin-filter-input"
            value={filters.date}
            onChange={(e) => setFilters(prev => ({ ...prev, date: e.target.value }))}
          />
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="admin-empty-state">
          <div className="admin-empty-icon">📦</div>
          <h3 className="admin-empty-title">No orders found</h3>
          <p className="admin-empty-description">
            No orders match your current filters.
          </p>
        </div>
      ) : (
        <div className="orders-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Delivery</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(order => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>
                    <div>
                      <div className="customer-name">{order.customer_name}</div>
                      <div className="customer-phone">{order.phone}</div>
                    </div>
                  </td>
                  <td>{order.delivery_room}, Block {order.delivery_block}</td>
                  <td className="order-total">{formatCurrency(order.total_amount)}</td>
                  <td>
                    <select
                      className="status-select"
                      value={order.status}
                      onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                      style={{ 
                        backgroundColor: getOrderStatusColor(order.status) + '20',
                        color: getOrderStatusColor(order.status)
                      }}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td>{formatDateTime(order.created_at)}</td>
                  <td>
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="btn btn-outline btn-sm"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedOrder && (
        <div className="admin-modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 className="admin-modal-title">Order #{selectedOrder.id}</h3>
              <button 
                className="admin-modal-close"
                onClick={() => setSelectedOrder(null)}
              >
                ×
              </button>
            </div>
            <div className="admin-modal-content">
              <div className="order-details">
                <div className="detail-section">
                  <h4>Customer Information</h4>
                  <p><strong>Name:</strong> {selectedOrder.customer_name}</p>
                  <p><strong>Phone:</strong> {selectedOrder.phone}</p>
                  <p><strong>Email:</strong> {selectedOrder.email}</p>
                </div>
                
                <div className="detail-section">
                  <h4>Delivery Information</h4>
                  <p><strong>Room:</strong> {selectedOrder.delivery_room}</p>
                  <p><strong>Block:</strong> {selectedOrder.delivery_block}</p>
                </div>

                <div className="detail-section">
                  <h4>Order Items</h4>
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="order-item-detail">
                      <span>{item.name}</span>
                      <span>Qty: {item.quantity}</span>
                      <span>{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="detail-section">
                  <h4>Payment Information</h4>
                  <p><strong>Method:</strong> {selectedOrder.payment_method}</p>
                  <p><strong>Total:</strong> {formatCurrency(selectedOrder.total_amount)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManager;
