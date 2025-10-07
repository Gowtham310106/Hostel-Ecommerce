import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { validateForm, validators } from '../../utils/validators';
import { getHostelBlockInfo } from '../../utils/helpers';
import './CheckoutForm.css';

const CheckoutForm = ({ onSubmit, loading }) => {
  const { user } = useAuth();
  const { cartItems } = useCart();
  const [formData, setFormData] = useState({
    delivery_room: user?.room || '',
    delivery_block: user?.hostel_block || '',
    payment_method: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});

  const hostelBlocks = [
    { value: 'A', label: 'Block A (Girls)', type: 'Girls' },
    { value: 'B', label: 'Block B (Girls)', type: 'Girls' },
    { value: 'C', label: 'Block C (Boys)', type: 'Boys' },
    { value: 'D', label: 'Block D (Boys)', type: 'Boys' }
  ];

  const paymentMethods = [
    { value: 'UPI', label: 'UPI Payment', icon: '📱' },
    { value: 'Credit Card', label: 'Credit Card', icon: '💳' },
    { value: 'Debit Card', label: 'Debit Card', icon: '💳' },
    { value: 'Net Banking', label: 'Net Banking', icon: '🏦' },
    { value: 'Cash on Delivery', label: 'Cash on Delivery', icon: '💵' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate form
    const validationRules = {
      delivery_room: [
        { validator: validators.isRequired, message: 'Room number is required' },
        { validator: validators.isValidRoom, message: 'Invalid room format (e.g., A-101)' }
      ],
      delivery_block: [
        { validator: validators.isRequired, message: 'Hostel block is required' }
      ],
      payment_method: [
        { validator: validators.isRequired, message: 'Payment method is required' }
      ]
    };

    const validation = validateForm(formData, validationRules);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // Additional validation for room and block consistency
    const roomBlock = formData.delivery_room.charAt(0).toUpperCase();
    if (roomBlock !== formData.delivery_block) {
      setErrors({ delivery_room: 'Room number must match the selected hostel block' });
      return;
    }

    // Prepare order data
    const orderData = {
      items: cartItems.map(item => ({
        product_id: item.id,
        quantity: item.quantity
      })),
      ...formData
    };

    onSubmit(orderData);
  };

  const selectedBlockInfo = getHostelBlockInfo(formData.delivery_block);

  return (
    <div className="checkout-form">
      <h2>Delivery Information</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>Delivery Address</h3>
          
          <div className="form-group">
            <label className="form-label">Hostel Block</label>
            <select
              name="delivery_block"
              className={`form-control ${errors.delivery_block ? 'error' : ''}`}
              value={formData.delivery_block}
              onChange={handleChange}
              disabled={loading}
            >
              <option value="">Select your hostel block</option>
              {hostelBlocks.map(block => (
                <option key={block.value} value={block.value}>
                  {block.label}
                </option>
              ))}
            </select>
            {errors.delivery_block && (
              <div className="error-message">{errors.delivery_block}</div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Room Number</label>
            <input
              type="text"
              name="delivery_room"
              className={`form-control ${errors.delivery_room ? 'error' : ''}`}
              placeholder="e.g., A-101, B-205, C-301"
              value={formData.delivery_room}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.delivery_room && (
              <div className="error-message">{errors.delivery_room}</div>
            )}
            {formData.delivery_block && (
              <div className="block-info">
                <span 
                  className="block-badge"
                  style={{ backgroundColor: selectedBlockInfo.color + '20', color: selectedBlockInfo.color }}
                >
                  {selectedBlockInfo.name} - {selectedBlockInfo.type} Hostel
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="form-section">
          <h3>Payment Method</h3>
          
          <div className="payment-methods">
            {paymentMethods.map(method => (
              <label key={method.value} className="payment-method">
                <input
                  type="radio"
                  name="payment_method"
                  value={method.value}
                  checked={formData.payment_method === method.value}
                  onChange={handleChange}
                  disabled={loading}
                />
                <div className="payment-method-content">
                  <div className="payment-icon">{method.icon}</div>
                  <span className="payment-label">{method.label}</span>
                </div>
              </label>
            ))}
          </div>
          {errors.payment_method && (
            <div className="error-message">{errors.payment_method}</div>
          )}
        </div>

        <div className="form-section">
          <h3>Special Instructions (Optional)</h3>
          
          <div className="form-group">
            <textarea
              name="notes"
              className="form-control"
              placeholder="Any special delivery instructions..."
              rows="3"
              value={formData.notes}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-section">
          <button 
            type="submit" 
            className="btn btn-primary btn-full-width btn-lg"
            disabled={loading || cartItems.length === 0}
          >
            {loading ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;
