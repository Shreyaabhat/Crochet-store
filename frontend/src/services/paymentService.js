import API from './api';

export const createPaymentOrder = async (amount) => {
  const response = await API.post('/payments/create-order', { amount });
  return response.data;
};

export const verifyPayment = async (paymentData) => {
  const response = await API.post('/payments/verify', paymentData);
  return response.data;
};

export const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};