import React, { useState } from 'react';
import { paymentService } from '../../services/paymentService';
import { formatCurrency } from '../../utils/helpers';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
import './PaymentOptions.css';

const PaymentOptions = ({ orderData, totalAmount, onPaymentSuccess, onPaymentError }) => {
  const [processing, setProcessing] = useState(false);

  const handleRazorpayPayment = async () => {
    try {
      setProcessing(true);

      // Create payment order
      const paymentOrder = await paymentService.createPaymentOrder(totalAmount);

      // Process payment with Razorpay
      paymentService.processRazorpayPayment(
        paymentOrder.order,
        (response) => {
          onPaymentSuccess({
            ...orderData,
            payment_id: response.razorpay_payment_id,
            payment_status: 'completed'
          });
        },
        (error) => {
          setProcessing(false);
          onPaymentError(error);
        }
      );

    } catch (error) {
      setProcessing(false);
      onPaymentError(error);
    }
  };

  const handleCashOnDelivery = () => {
    onPaymentSuccess({
      ...orderData,
      payment_status: 'pending'
    });
  };

  const paymentMethods = [
    {
      id: 'razorpay',
      name: 'Pay Online',
      description: 'Pay securely with UPI, Card, or Net Banking',
      icon: '💳',
      handler: handleRazorpayPayment,
      recommended: true
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      description: 'Pay when your order is delivered',
      icon: '💵',
      handler: handleCashOnDelivery,
      recommended: false
    }
  ];

  if (processing) {
    return (
      <div className="payment-processing">
        <LoadingSpinner size="large" text="Processing payment..." />
        <p>Please don't close this window while we process your payment.</p>
      </div>
    );
  }

  return (
    <div className="payment-options">
      <div className="payment-header">
        <h3>Choose Payment Method</h3>
        <div className="payment-total">
          Total: {formatCurrency(totalAmount)}
        </div>
      </div>

      <div className="payment-methods-list">
        {paymentMethods.map(method => (
          <div key={method.id} className="payment-option">
            <div className="payment-option-content">
              <div className="payment-option-icon">{method.icon}</div>
              <div className="payment-option-info">
                <div className="payment-option-name">
                  {method.name}
                  {method.recommended && (
                    <span className="recommended-badge">Recommended</span>
                  )}
                </div>
                <div className="payment-option-description">
                  {method.description}
                </div>
              </div>
            </div>
            <button
              className={`btn ${method.recommended ? 'btn-primary' : 'btn-outline'}`}
              onClick={method.handler}
              disabled={processing}
            >
              {method.id === 'razorpay' ? 'Pay Now' : 'Place Order'}
            </button>
          </div>
        ))}
      </div>

      <div className="payment-security">
        <div className="security-badges">
          <div className="security-badge">
            <span className="security-icon">🔒</span>
            <span>SSL Encrypted</span>
          </div>
          <div className="security-badge">
            <span className="security-icon">🛡️</span>
            <span>Secure Payment</span>
          </div>
          <div className="security-badge">
            <span className="security-icon">✅</span>
            <span>Trusted Gateway</span>
          </div>
        </div>
        <p className="security-note">
          Your payment information is processed securely. We do not store credit card details.
        </p>
      </div>
    </div>
  );
};

export default PaymentOptions;
