import axiosInstance from './axiosInstance';

export const loginApi = (data) =>
  axiosInstance.post('/auth/login', data);

export const signupApi = (data) =>
  axiosInstance.post('/auth/signup', data);

export const changePasswordApi = (data) =>
  axiosInstance.put('/auth/change-password', data);