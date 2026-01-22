import API from './api';

export const createOrder = async (orderData) => {
  const response = await API.post('/orders', orderData);
  return response.data;
};

export const getUserOrders = async (params) => {
  const response = await API.get('/orders', { params });
  return response.data;
};

export const getOrderById = async (id) => {
  const response = await API.get(`/orders/${id}`);
  return response.data;
};

export const cancelOrder = async (id) => {
  const response = await API.put(`/orders/${id}/cancel`);
  return response.data;
};

export const updateOrderStatus = async (id, data) => {
  const response = await API.put(`/orders/${id}/status`, data);
  return response.data;
};