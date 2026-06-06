import axiosInstance from './axiosInstance';

export const getDashboardApi = () =>
  axiosInstance.get('/admin/dashboard');

export const createUserApi = (data) =>
  axiosInstance.post('/admin/users', data);

export const getUsersApi = (params) =>
  axiosInstance.get('/admin/users', { params });

export const getUserDetailApi = (id) =>
  axiosInstance.get(`/admin/users/${id}`);

export const createStoreApi = (data) =>
  axiosInstance.post('/admin/stores', data);

export const getAdminStoresApi = (params) =>
  axiosInstance.get('/admin/stores', { params });