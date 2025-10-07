import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { productService } from '../services/productService';
import { orderService } from '../services/orderService';
import ProductCard from '../components/Product/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import { formatCurrency, getHostelBlockInfo } from '../utils/helpers';
import './Home.css';

const Home = () => {
  const { user } = useAuth();
  const { getTotalItems, getTotalPrice } = useCart();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHomeData();
  }, [user]);

  const loadHomeData = async () => {
    try {
      setLoading(true);
      
      const [productsData, categoriesData] = await Promise.all([
        productService.getProducts({ limit: 6 }),
        productService.getCategories()
      ]);

      // Load recent orders for the user
      let ordersData = [];
      if (user) {
        try {
          ordersData = await orderService.getUserOrders(user.id);
          ordersData = ordersData.slice(0, 3); // Get last 3 orders
        } catch (error) {
          console.error('Error loading recent orders:', error);
        }
      }

      setFeaturedProducts(productsData.slice(0, 6));
      setCategories(categoriesData);
      setRecentOrders(ordersData);
    } catch (error) {
      console.error('Error loading home data:', error);
    } finally {
      setLoading(false);
    }
  };

  const hostelInfo = getHostelBlockInfo(user?.hostel_block);

  if (loading) {
    return <LoadingSpinner text="Loading dashboard..." />;
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="welcome-message">
              <h1>Welcome back, {user?.name}!</h1>
              <p>
                Room {user?.room} • {hostelInfo.name} ({hostelInfo.type})
              </p>
            </div>
            
            <div className="quick-stats">
              <div className="stat-card">
                <div className="stat-icon">🛒</div>
                <div className="stat-info">
                  <div className="stat-number">{getTotalItems()}</div>
                  <div className="stat-label">Items in Cart</div>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <div className="stat-number">{formatCurrency(getTotalPrice())}</div>
                  <div className="stat-label">Cart Total</div>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">📦</div>
                <div className="stat-info">
                  <div className="stat-number">{recentOrders.length}</div>
                  <div className="stat-label">Recent Orders</div>
                </div>
              </div>
            </div>

            {getTotalItems() > 0 && (
              <div className="hero-actions">
                <Link to="/cart" className="btn btn-primary btn-lg">
                  View Cart ({getTotalItems()} items)
                </Link>
                <Link to="/products" className="btn btn-outline btn-lg">
                  Continue Shopping
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2>Shop by Category</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <Link 
                key={category.id} 
                to={`/products?category=${category.id}`}
                className="category-card"
              >
                <div className="category-icon">{category.icon}</div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span className="category-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <Link to="/products" className="view-all-link">
              View All Products →
            </Link>
          </div>
          
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Recent Orders Section */}
      {recentOrders.length > 0 && (
        <section className="recent-orders-section">
          <div className="container">
            <div className="section-header">
              <h2>Recent Orders</h2>
              <Link to="/orders" className="view-all-link">
                View All Orders →
              </Link>
            </div>
            
            <div className="orders-list">
              {recentOrders.map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <span className="order-id">Order #{order.id}</span>
                    <span className={`order-status order-status--${order.status}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  <div className="order-info">
                    <div className="order-total">{formatCurrency(order.total_amount)}</div>
                    <div className="order-date">
                      {new Date(order.created_at).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="order-items">
                    {order.items?.slice(0, 2).map((item, index) => (
                      <span key={index} className="order-item">
                        {item.name} (x{item.quantity})
                      </span>
                    ))}
                    {order.items?.length > 2 && (
                      <span className="more-items">+{order.items.length - 2} more</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quick Actions */}
      <section className="quick-actions-section">
        <div className="container">
          <h2>Quick Actions</h2>
          <div className="quick-actions-grid">
            <Link to="/products" className="action-card">
              <div className="action-icon">🛍️</div>
              <h3>Browse Products</h3>
              <p>Explore our full range of snacks, stationeries, and personal care items</p>
            </Link>
            
            <Link to="/orders" className="action-card">
              <div className="action-icon">📋</div>
              <h3>Track Orders</h3>
              <p>Check the status of your recent orders and delivery updates</p>
            </Link>
            
            <Link to="/profile" className="action-card">
              <div className="action-icon">👤</div>
              <h3>Manage Profile</h3>
              <p>Update your account information and delivery preferences</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
