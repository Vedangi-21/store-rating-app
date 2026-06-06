import axiosInstance from './axiosInstance';

export const getOwnerDashboardApi = () =>
  axiosInstance.get('/owner/dashboard');