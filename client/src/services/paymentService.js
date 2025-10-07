import api from './api';

export const paymentService = {
  // Create Razorpay order
  createPaymentOrder: async (amount, currency = 'INR') => {
    try {
      const response = await api.post('/payments/create-order', {
        amount,
        currency
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Verify Razorpay payment
  verifyPayment: async (paymentData) => {
    try {
      const response = await api.post('/payments/verify', paymentData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Process payment with Razorpay
  processRazorpayPayment: (orderData, onSuccess, onError) => {
    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID,
      amount: orderData.amount,
      currency: orderData.currency,
      name: 'Hostel Mart',
      description: 'Order Payment',
      order_id: orderData.id,
      handler: async (response) => {
        try {
          const verificationResult = await paymentService.verifyPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature
          });
          
          if (verificationResult.success) {
            onSuccess(response);
          } else {
            onError(new Error('Payment verification failed'));
          }
        } catch (error) {
          onError(error);
        }
      },
      modal: {
        ondismiss: () => {
          onError(new Error('Payment cancelled by user'));
        }
      },
      theme: {
        color: '#3b82f6'
      }
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  }
};
