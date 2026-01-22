import API from './api';

export const getUserProfile = async () => {
  const response = await API.get('/users/profile');
  return response.data;
};

export const updateProfile = async (userData) => {
  const response = await API.put('/users/profile', userData);
  return response.data;
};

export const getWishlist = async () => {
  const response = await API.get('/users/wishlist');
  return response.data;
};

export const addToWishlist = async (productId) => {
  const response = await API.post('/users/wishlist', { productId });
  return response.data;
};

export const removeFromWishlist = async (productId) => {
  const response = await API.delete(`/users/wishlist/${productId}`);
  return response.data;
};