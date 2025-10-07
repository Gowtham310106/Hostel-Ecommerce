import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Dashboard from '../components/Admin/Dashboard';
import OrderManager from '../components/Admin/OrderManager';
import ProductManager from '../components/Admin/ProductManager';
import './Admin.css';

const Admin = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigationItems = [
    { path: '/admin', label: 'Dashboard', icon: '📊', exact: true },
    { path: '/admin/orders', label: 'Orders', icon: '🛒' },
    { path: '/admin/products', label: 'Products', icon: '📦' },
    { path: '/admin/users', label: 'Users', icon: '👥' }
  ];

  const isActive = (path, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="admin-page">
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <h3>Admin Panel</h3>
          <div className="admin-info">
            <div className="admin-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="admin-details">
              <div className="admin-name">{user?.name}</div>
              <div className="admin-role">Administrator</div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navigationItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive(item.path, item.exact) ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="btn btn-outline btn-sm">
            Back to Store
          </Link>
        </div>
      </div>

      <div className="admin-main">
        <div className="admin-header">
          <button 
            className="mobile-menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
          <div className="admin-breadcrumb">
            <span>Admin</span>
            {location.pathname !== '/admin' && (
              <>
                <span>/</span>
                <span>{location.pathname.split('/').pop()}</span>
              </>
            )}
          </div>
        </div>

        <div className="admin-content">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="orders" element={<OrderManager />} />
            <Route path="products" element={<ProductManager />} />
            <Route path="users" element={<div>Users Management (Coming Soon)</div>} />
          </Routes>
        </div>
      </div>

      {sidebarOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Admin;
