import React from 'react';
import { useCart } from '../../contexts/CartContext';
import { formatCurrency } from '../../utils/helpers';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(item.id);
    } else {
      updateQuantity(item.id, newQuantity);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  const subtotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <div className="product-emoji">{item.image || '📦'}</div>
      </div>

      <div className="cart-item-info">
        <h3 className="cart-item-name">{item.name}</h3>
        <p className="cart-item-description">{item.description}</p>
        <div className="cart-item-price">
          {formatCurrency(item.price)} each
        </div>
        <div className="cart-item-category">
          Category: {item.category}
        </div>
      </div>

      <div className="cart-item-controls">
        <div className="quantity-controls">
          <button
            className="quantity-btn"
            onClick={() => handleQuantityChange(item.quantity - 1)}
            disabled={item.quantity <= 1}
          >
            −
          </button>
          <span className="quantity-display">{item.quantity}</span>
          <button
            className="quantity-btn"
            onClick={() => handleQuantityChange(item.quantity + 1)}
            disabled={item.quantity >= item.stock}
          >
            +
          </button>
        </div>

        <div className="cart-item-subtotal">
          {formatCurrency(subtotal)}
        </div>

        <button
          className="remove-btn"
          onClick={handleRemove}
          title="Remove item"
        >
          🗑️
        </button>
      </div>

      {item.quantity >= item.stock && (
        <div className="stock-warning">
          Maximum available quantity: {item.stock}
        </div>
      )}
    </div>
  );
};

export default CartItem;
