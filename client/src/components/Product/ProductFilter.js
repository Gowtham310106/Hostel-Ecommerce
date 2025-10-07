import React from 'react';
import './ProductFilter.css';

const ProductFilter = ({ filters, categories, onFilterChange, totalProducts }) => {
  const handleSearchChange = (e) => {
    onFilterChange({ search: e.target.value });
  };

  const handleCategoryChange = (e) => {
    onFilterChange({ category: e.target.value });
  };

  const handleSortChange = (e) => {
    const [sortBy, sortOrder] = e.target.value.split('-');
    onFilterChange({ sortBy, sortOrder });
  };

  const clearFilters = () => {
    onFilterChange({
      search: '',
      category: 'all',
      sortBy: 'name',
      sortOrder: 'asc'
    });
  };

  const hasActiveFilters = filters.search || filters.category !== 'all' || filters.sortBy !== 'name' || filters.sortOrder !== 'asc';

  return (
    <div className="product-filter">
      <div className="filter-header">
        <h3>Products</h3>
        <span className="product-count">{totalProducts} items</span>
      </div>

      <div className="filter-controls">
        <div className="filter-group">
          <label className="filter-label">Search Products</label>
          <input
            type="text"
            placeholder="Search by name or description..."
            className="filter-search"
            value={filters.search}
            onChange={handleSearchChange}
          />
        </div>

        <div className="filter-group">
          <label className="filter-label">Category</label>
          <select 
            className="filter-select"
            value={filters.category}
            onChange={handleCategoryChange}
          >
            <option value="all">All Categories</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.icon} {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Sort By</label>
          <select 
            className="filter-select"
            value={`${filters.sortBy}-${filters.sortOrder}`}
            onChange={handleSortChange}
          >
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="price-asc">Price (Low to High)</option>
            <option value="price-desc">Price (High to Low)</option>
            <option value="rating-desc">Highest Rated</option>
            <option value="stock-desc">Most in Stock</option>
          </select>
        </div>

        {hasActiveFilters && (
          <div className="filter-group">
            <button 
              className="btn btn-outline btn-sm clear-filters"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {hasActiveFilters && (
        <div className="active-filters">
          {filters.search && (
            <span className="filter-tag">
              Search: "{filters.search}"
              <button onClick={() => onFilterChange({ search: '' })}>×</button>
            </span>
          )}
          {filters.category !== 'all' && (
            <span className="filter-tag">
              Category: {categories.find(cat => cat.id == filters.category)?.name}
              <button onClick={() => onFilterChange({ category: 'all' })}>×</button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductFilter;

