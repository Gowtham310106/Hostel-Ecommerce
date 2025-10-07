import React from 'react';
import ProductList from '../components/Product/ProductList';
import './Products.css';

const Products = () => {
  return (
    <div className="products-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">
            Browse our complete collection of snacks, stationeries, and personal care items
          </p>
        </div>
      </div>

      <div className="container">
        <ProductList />
      </div>
    </div>
  );
};

export default Products;
