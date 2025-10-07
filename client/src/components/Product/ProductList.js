import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import ProductFilter from './ProductFilter';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
import { productService } from '../../services/productService';
import { debounce } from '../../utils/helpers';
import './ProductList.css';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    sortBy: 'name',
    sortOrder: 'asc'
  });

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    const debouncedSearch = debounce(() => {
      loadProducts();
    }, 300);

    debouncedSearch();
  }, [filters]);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      const [productsData, categoriesData] = await Promise.all([
        productService.getProducts(),
        productService.getCategories()
      ]);
      
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error loading initial data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadProducts = async () => {
    try {
      const queryFilters = {};
      
      if (filters.search) {
        queryFilters.search = filters.search;
      }
      
      if (filters.category !== 'all') {
        queryFilters.category = filters.category;
      }
      
      const productsData = await productService.getProducts(queryFilters);
      
      // Sort products locally
      const sortedProducts = sortProducts(productsData, filters.sortBy, filters.sortOrder);
      setProducts(sortedProducts);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const sortProducts = (products, sortBy, sortOrder) => {
    const sorted = [...products].sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });
    
    return sorted;
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters
    }));
  };

  if (loading) {
    return <LoadingSpinner text="Loading products..." />;
  }

  return (
    <div className="product-list-container">
      <ProductFilter
        filters={filters}
        categories={categories}
        onFilterChange={handleFilterChange}
        totalProducts={products.length}
      />

      {products.length === 0 ? (
        <div className="no-products">
          <div className="no-products-icon">📦</div>
          <h3>No products found</h3>
          <p>Try adjusting your search criteria or browse different categories.</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
