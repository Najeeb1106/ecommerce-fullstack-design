/**
 * api.js — Central Axios instance + all API service functions
 * Place in: client/src/api/api.js
 *
 * Usage:
 *   import { productAPI, authAPI, orderAPI } from '../api/api';
 */

import axios from 'axios';

// Base URL — set in .env as VITE_API_URL
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// ============================================================
// Axios instance
// ============================================================
const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('shophub_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Global response error handler
api.interceptors.response.use(
  (res) => res,
  (error) => {
    // Auto-logout on 401 (expired/invalid token)
    if (error.response?.status === 401) {
      localStorage.removeItem('shophub_token');
      localStorage.removeItem('shophub_user');
      // Optionally redirect: window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============================================================
// PRODUCT API
// ============================================================
export const productAPI = {
  /**
   * Get products with optional filters
   * @param {Object} params - { category, search, page, limit, sort, minPrice, maxPrice, rating, featured }
   */
  getAll: (params = {}) => api.get('/products', { params }),

  getById: (id) => api.get(`/products/${id}`),

  // Admin only
  create: (formData) => api.post('/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),

  update: (id, formData) => api.put(`/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),

  delete: (id) => api.delete(`/products/${id}`),

  addReview: (id, reviewData) => api.post(`/products/${id}/reviews`, reviewData),
};

// ============================================================
// AUTH API
// ============================================================
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
  profile:  ()     => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  toggleWishlist: (productId) => api.put(`/auth/wishlist/${productId}`),
};

// ============================================================
// ORDER API
// ============================================================
export const orderAPI = {
  create:   (orderData) => api.post('/orders', orderData),
  getMyOrders: ()       => api.get('/orders/mine'),
  getById:  (id)        => api.get(`/orders/${id}`),
};

// ============================================================
// ADMIN API
// ============================================================
export const adminAPI = {
  getStats:   ()           => api.get('/admin/stats'),
  getUsers:   (params = {}) => api.get('/admin/users', { params }),
  deleteUser: (id)          => api.delete(`/admin/users/${id}`),
  getAllOrders: (params = {}) => api.get('/orders', { params }),
  updateOrderStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
};

export default api;
