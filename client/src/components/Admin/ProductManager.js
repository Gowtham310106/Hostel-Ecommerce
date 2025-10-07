import React, { useState, useEffect } from 'react';
import { formatCurrency } from '../../../utils/helpers';
import LoadingSpinner from '../../LoadingSpinner/LoadingSpinner';
import { toast } from 'react-toastify';
import './ProductManager.css';

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [filters, setFilters] = useState({
    category: 'all',
    search: '',
    status: 'all'
  });

  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category_id: '',
    image_url: '',
    is_active: true
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Mock categories data
      const mockCategories = [
        { id: 1, name: 'Snacks', icon: '🍿' },
        { id: 2, name: 'Stationeries', icon: '📚' },
        { id: 3, name: 'Personal Care', icon: '🧴' }
      ];

      // Mock products data
      const mockProducts = [
        {
          id: 1,
          name: 'Maggi Noodles',
          description: 'Instant noodles - Ready in 2 minutes',
          price: 15.00,
          stock: 50,
          category_id: 1,
          category_name: 'Snacks',
          image_url: '🍜',
          rating: 4.5,
          is_active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 2,
          name: 'A4 Notebook',
          description: '200 pages ruled notebook for notes',
          price: 60.00,
          stock: 20,
          category_id: 2,
          category_name: 'Stationeries',
          image_url: '📓',
          rating: 4.7,
          is_active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 3,
          name: 'Dettol Soap',
          description: 'Antibacterial soap bar 100g',
          price: 35.00,
          stock: 35,
          category_id: 3,
          category_name: 'Personal Care',
          image_url: '🧼',
          rating: 4.8,
          is_active: true,
          created_at: new Date().toISOString()
        },
        {
          id: 4,
          name: 'Parle-G Biscuits',
          description: 'Classic glucose biscuits pack',
          price: 10.00,
          stock: 0,
          category_id: 1,
          category_name: 'Snacks',
          image_url: '🍪',
          rating: 4.2,
          is_active: false,
          created_at: new Date().toISOString()
        }
      ];

      setCategories(mockCategories);
      setProducts(mockProducts);
      setLoading(false);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load data');
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProductForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingProduct) {
        // Update existing product
        setProducts(prev => prev.map(product => 
          product.id === editingProduct.id 
            ? { ...product, ...productForm, category_name: categories.find(c => c.id == productForm.category_id)?.name }
            : product
        ));
        toast.success('Product updated successfully');
        setEditingProduct(null);
      } else {
        // Add new product
        const newProduct = {
          ...productForm,
          id: Math.max(...products.map(p => p.id), 0) + 1,
          category_name: categories.find(c => c.id == productForm.category_id)?.name,
          rating: 0,
          created_at: new Date().toISOString()
        };
        setProducts(prev => [...prev, newProduct]);
        toast.success('Product added successfully');
      }

      resetForm();
      setShowAddModal(false);
    } catch (error) {
      toast.error('Failed to save product');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category_id: product.category_id,
      image_url: product.image_url,
      is_active: product.is_active
    });
    setShowAddModal(true);
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        setProducts(prev => prev.filter(product => product.id !== productId));
        toast.success('Product deleted successfully');
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  const handleToggleStatus = async (productId) => {
    try {
      setProducts(prev => prev.map(product => 
        product.id === productId 
          ? { ...product, is_active: !product.is_active }
          : product
      ));
      toast.success('Product status updated');
    } catch (error) {
      toast.error('Failed to update product status');
    }
  };

  const resetForm = () => {
    setProductForm({
      name: '',
      description: '',
      price: '',
      stock: '',
      category_id: '',
      image_url: '',
      is_active: true
    });
    setEditingProduct(null);
  };

  const filteredProducts = products.filter(product => {
    if (filters.category !== 'all' && product.category_id != filters.category) return false;
    if (filters.status !== 'all' && (filters.status === 'active' ? !product.is_active : product.is_active)) return false;
    if (filters.search && !product.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  if (loading) {
    return <LoadingSpinner text="Loading products..." />;
  }

  return (
    <div className="product-manager">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Product Management</h2>
        <div className="admin-actions">
          <button 
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary btn-sm"
          >
            + Add Product
          </button>
        </div>
      </div>

      <div className="admin-filters">
        <div className="admin-filter-group">
          <label className="admin-filter-label">Category</label>
          <select
            className="admin-filter-select"
            value={filters.category}
            onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
          >
            <option value="all">All Categories</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.icon} {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="admin-filter-group">
          <label className="admin-filter-label">Status</label>
          <select
            className="admin-filter-select"
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="admin-filter-group">
          <label className="admin-filter-label">Search</label>
          <input
            type="text"
            className="admin-filter-input"
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
          />
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="admin-empty-state">
          <div className="admin-empty-icon">📦</div>
          <h3 className="admin-empty-title">No products found</h3>
          <p className="admin-empty-description">
            No products match your current filters.
          </p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card-admin">
              <div className="product-image-admin">
                {product.image_url}
              </div>
              
              <div className="product-info-admin">
                <div className="product-header-admin">
                  <h3 className="product-name-admin">{product.name}</h3>
                  <div className={`product-status ${product.is_active ? 'active' : 'inactive'}`}>
                    {product.is_active ? 'Active' : 'Inactive'}
                  </div>
                </div>
                
                <p className="product-description-admin">{product.description}</p>
                
                <div className="product-meta-admin">
                  <div className="product-price-admin">{formatCurrency(product.price)}</div>
                  <div className="product-category-admin">{product.category_name}</div>
                </div>
                
                <div className="product-stats-admin">
                  <div className="stat-item-admin">
                    <span className="stat-label-admin">Stock:</span>
                    <span className={`stat-value-admin ${product.stock <= 5 ? 'low-stock' : ''}`}>
                      {product.stock}
                    </span>
                  </div>
                  <div className="stat-item-admin">
                    <span className="stat-label-admin">Rating:</span>
                    <span className="stat-value-admin">⭐ {product.rating}</span>
                  </div>
                </div>
                
                <div className="product-actions-admin">
                  <button
                    onClick={() => handleEdit(product)}
                    className="btn btn-outline btn-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleToggleStatus(product.id)}
                    className={`btn btn-sm ${product.is_active ? 'btn-secondary' : 'btn-success'}`}
                  >
                    {product.is_active ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Product Modal */}
      {showAddModal && (
        <div className="admin-modal-overlay" onClick={() => {
          setShowAddModal(false);
          resetForm();
        }}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 className="admin-modal-title">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button 
                className="admin-modal-close"
                onClick={() => {
                  setShowAddModal(false);
                  resetForm();
                }}
              >
                ×
              </button>
            </div>
            
            <div className="admin-modal-content">
              <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-row">
                  <div className="admin-form-group">
                    <label className="admin-form-label">Product Name</label>
                    <input
                      type="text"
                      name="name"
                      className="admin-form-control"
                      value={productForm.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="admin-form-group">
                    <label className="admin-form-label">Category</label>
                    <select
                      name="category_id"
                      className="admin-form-control"
                      value={productForm.category_id}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map(category => (
                        <option key={category.id} value={category.id}>
                          {category.icon} {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="admin-form-group">
                  <label className="admin-form-label">Description</label>
                  <textarea
                    name="description"
                    className="admin-form-control"
                    value={productForm.description}
                    onChange={handleInputChange}
                    rows="3"
                  />
                </div>

                <div className="form-row">
                  <div className="admin-form-group">
                    <label className="admin-form-label">Price (₹)</label>
                    <input
                      type="number"
                      name="price"
                      className="admin-form-control"
                      value={productForm.price}
                      onChange={handleInputChange}
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>

                  <div className="admin-form-group">
                    <label className="admin-form-label">Stock Quantity</label>
                    <input
                      type="number"
                      name="stock"
                      className="admin-form-control"
                      value={productForm.stock}
                      onChange={handleInputChange}
                      min="0"
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <label className="admin-form-label">Product Emoji/Image</label>
                  <input
                    type="text"
                    name="image_url"
                    className="admin-form-control"
                    value={productForm.image_url}
                    onChange={handleInputChange}
                    placeholder="e.g., 🍜, 📓, 🧼"
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-form-checkbox">
                    <input
                      type="checkbox"
                      name="is_active"
                      checked={productForm.is_active}
                      onChange={handleInputChange}
                    />
                    <span className="checkbox-label">Active Product</span>
                  </label>
                </div>

                <div className="admin-modal-footer">
                  <button 
                    type="button"
                    onClick={() => {
                      setShowAddModal(false);
                      resetForm();
                    }}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManager;
