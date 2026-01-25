import axios from 'axios';
import { getApiUrl } from '../config';

const api = axios.create({
  baseURL: getApiUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

// Auth APIs
export const register = (username, password, role) =>
  api.post('/auth/register', { username, password, role });

export const login = (username, password) =>
  api.post('/auth/login', { username, password });

export const logout = () =>
  api.post('/auth/logout');

export const getUserInfo = () =>
  api.get('/user/me');

// Course APIs
export const getCourses = () =>
  api.get('/courses');

export const getCourse = (id) =>
  api.get(`/course/${id}`);

export const completeCourse = (id) =>
  api.post(`/course/${id}/complete`);

// Order APIs
export const uploadImage = (formData) =>
  api.post('/order/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

export const createOrder = (description, address, location, image_url) =>
  api.post('/order', { description, address, location, image_url });

export const claimOrder = (location) =>
  api.post('/order/claim', { location });

export const getOrder = (id) =>
  api.get(`/order/${id}`);

export const updateReceiverLocation = (id, location) =>
  api.post(`/order/${id}/receiver-location`, { location });

export const completeOrder = (id) =>
  api.post(`/order/${id}/complete`);

export default api;
