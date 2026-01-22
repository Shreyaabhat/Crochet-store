import API from './api';

export const applyAsArtisan = async (formData) => {
  const response = await API.post('/artisans/apply', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

export const getArtisanProfile = async () => {
  const response = await API.get('/artisans/profile');
  return response.data;
};

export const updateArtisanProfile = async (formData) => {
  const response = await API.put('/artisans/profile', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

export const getAllArtisans = async (params) => {
  const response = await API.get('/artisans', { params });
  return response.data;
};

export const getArtisanById = async (id) => {
  const response = await API.get(`/artisans/${id}`);
  return response.data;
};

export const getArtisanStats = async () => {
  const response = await API.get('/artisans/stats');
  return response.data;
};
