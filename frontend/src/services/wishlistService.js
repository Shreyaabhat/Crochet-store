import API from './api';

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

export const toggleWishlist = async (productId, isInWishlist) => {
  if (isInWishlist) {
    return await removeFromWishlist(productId);
  } else {
    return await addToWishlist(productId);
  }
};