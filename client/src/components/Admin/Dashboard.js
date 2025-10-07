import React, { useState, useEffect } from 'react';
import { formatCurrency } from '../../../utils/helpers';
import LoadingSpinner from '../../LoadingSpinner/LoadingSpinner';
import './Dashboard.css';

// This would typically come from an API call
const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setDashboardData({
        stats: {
          total_students: 45,
          total_products: 18,
          total_orders: 123,
          pending_orders: 8,
          processing_orders: 5,
          delivered_orders: 98,
          total_revenue: 15450,
          average_order_value: 125.6
        },
        recent_orders: [
          {
            id: 1001,
            customer_name: 'Priya Sharma',
            total_amount: 95,
            status: 'pending',
            delivery_block: 'A',
            delivery_room: 'A-101',
            created_at: new Date().toISOString()
          },
          {
            id: 1002,
            customer_name: 'Rahul Kumar',
            total_amount: 255,
            status: 'processing',
            delivery_block: 'C',
            delivery_room: 'C-205',
            created_at: new Date().toISOString()
          }
        ],
        popular_products: [
          { name: 'Maggi Noodles', total_sold: 45, order_count: 32 },
          { name: 'A4 Notebook', total_sold: 28, order_count: 25 },
          { name: 'Dettol Soap', total_sold: 35, order_count: 22 }
        ],
        orders_by_block: [
          { delivery_block: 'A', order_count: 32, total_revenue: 4200 },
          { delivery_block: 'B', order_count: 28, total_revenue: 3850 },
          { delivery_block: 'C', order_count: 35, total_revenue: 4500 },
          { delivery_block: 'D', order_count: 28, total_revenue: 2900 }
        ]
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <LoadingSpinner text="Loading dashboard..." />;
  }

  const { stats, recent_orders, popular_products, orders_by_block } = dashboardData;

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <p>Overview of your hostel e-commerce platform</p>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <div className="stat-number">{stats.total_students}</div>
            <div className="stat-label">Total Students</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <div className="stat-number">{stats.total_products}</div>
            <div className="stat-label">Total Products</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🛒</div>
          <div className="stat-content">
            <div className="stat-number">{stats.total_orders}</div>
            <div className="stat-label">Total Orders</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <div className="stat-number">{formatCurrency(stats.total_revenue)}</div>
            <div className="stat-label">Total Revenue</div>
          </div>
        </div>
      </div>

      {/* Order Status Overview */}
      <div className="status-overview">
        <h3>Order Status Overview</h3>
        <div className="status-cards">
          <div className="status-card pending">
            <div className="status-number">{stats.pending_orders}</div>
            <div className="status-label">Pending</div>
          </div>
          <div className="status-card processing">
            <div className="status-number">{stats.processing_orders}</div>
            <div className="status-label">Processing</div>
          </div>
          <div className="status-card delivered">
            <div className="status-number">{stats.delivered_orders}</div>
            <div className="status-label">Delivered</div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Recent Orders */}
        <div className="dashboard-section">
          <h3>Recent Orders</h3>
          <div className="recent-orders">
            {recent_orders.map(order => (
              <div key={order.id} className="order-item">
                <div className="order-info">
                  <div className="order-id">#{order.id}</div>
                  <div className="customer-name">{order.customer_name}</div>
                  <div className="order-location">
                    {order.delivery_room}, Block {order.delivery_block}
                  </div>
                </div>
                <div className="order-amount">{formatCurrency(order.total_amount)}</div>
                <div className={`order-status status-${order.status}`}>
                  {order.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Products */}
        <div className="dashboard-section">
          <h3>Popular Products</h3>
          <div className="popular-products">
            {popular_products.map((product, index) => (
              <div key={index} className="product-item">
                <div className="product-rank">#{index + 1}</div>
                <div className="product-info">
                  <div className="product-name">{product.name}</div>
                  <div className="product-stats">
                    {product.total_sold} sold in {product.order_count} orders
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Orders by Block */}
        <div className="dashboard-section">
          <h3>Orders by Hostel Block</h3>
          <div className="block-stats">
            {orders_by_block.map(block => (
              <div key={block.delivery_block} className="block-item">
                <div className="block-header">
                  <div className="block-name">Block {block.delivery_block}</div>
                  <div className="block-revenue">{formatCurrency(block.total_revenue)}</div>
                </div>
                <div className="block-orders">{block.order_count} orders</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
