import API from './api';

export const createReview = async (reviewData) => {
  const response = await API.post('/reviews', reviewData);
  return response.data;
};

export const getProductReviews = async (productId, params) => {
  const response = await API.get(`/reviews/product/${productId}`, { params });
  return response.data;
};
