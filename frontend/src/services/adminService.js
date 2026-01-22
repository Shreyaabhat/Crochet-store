import API from './api';

export const getDashboardStats = async () => {
  const response = await API.get('/admin/stats');
  return response.data;
};

export const getPendingArtisans = async () => {
  const response = await API.get('/admin/artisans/pending');
  return response.data;
};

export const approveArtisan = async (id) => {
  const response = await API.put(`/admin/artisans/${id}/approve`);
  return response.data;
};

export const rejectArtisan = async (id, reason) => {
  const response = await API.put(`/admin/artisans/${id}/reject`, { reason });
  return response.data;
};

export const getAllUsers = async (params) => {
  const response = await API.get('/admin/users', { params });
  return response.data;
};

export const createCategory = async (categoryData) => {
  const response = await API.post('/admin/categories', categoryData);
  return response.data;
};

export const updateCategory = async (id, categoryData) => {
  const response = await API.put(`/admin/categories/${id}`, categoryData);
  return response.data;
};

export const deleteCategory = async (id) => {
  const response = await API.delete(`/admin/categories/${id}`);
  return response.data;
};