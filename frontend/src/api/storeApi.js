import axiosInstance from './axiosInstance';

export const getStoresApi = (params) =>
  axiosInstance.get('/stores', { params });

export const submitRatingApi = (data) =>
  axiosInstance.post('/ratings', data);

export const updateRatingApi = (storeId, data) =>
  axiosInstance.put(`/ratings/${storeId}`, data);