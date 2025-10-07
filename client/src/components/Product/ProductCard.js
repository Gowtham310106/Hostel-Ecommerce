import React from 'react';
import { useCart } from '../../contexts/CartContext';
import { formatCurrency, getStockStatus } from '../../utils/helpers';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, getItemQuantity } = useCart();
  const stockStatus = getStockStatus(product.stock);
  const quantityInCart = getItemQuantity(product.id);

  const handleAddToCart = () => {
    addToCart(product);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">⭐</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">⭐</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">☆</span>);
    }

    return stars;
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <div className="product-emoji">{product.image || '📦'}</div>
        {product.stock <= 5 && product.stock > 0 && (
          <div className="stock-badge low-stock">Low Stock</div>
        )}
        {product.stock === 0 && (
          <div className="stock-badge out-of-stock">Out of Stock</div>
        )}
      </div>

      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <div className="product-meta">
          <div className="product-price">{formatCurrency(product.price)}</div>
          <div className="product-rating">
            <div className="stars">
              {renderStars(product.rating)}
            </div>
            <span className="rating-text">({product.rating})</span>
          </div>
        </div>

        <div className="product-stock">
          <span 
            className={`stock-status stock-status--${stockStatus.status}`}
            style={{ color: stockStatus.color }}
          >
            {stockStatus.text}: {product.stock} units
          </span>
        </div>

        <div className="product-actions">
          {quantityInCart > 0 && (
            <div className="cart-quantity">
              In Cart: {quantityInCart}
            </div>
          )}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`btn ${product.stock === 0 ? 'btn-secondary' : 'btn-primary'} add-to-cart-btn`}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
