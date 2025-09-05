// src/services/api.js
import axios from 'axios';

// Create axios instance with base config
const api = axios.create({
  baseURL: '/api',
  withCredentials: true, // Essential for Sanctum CSRF protection
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    
    if (error.response?.status === 419) {
      // CSRF token mismatch - try to refresh it
      return api.get('/sanctum/csrf-cookie').then(() => {
        // Retry the original request
        const config = error.config;
        return api.request(config);
      });
    }
    
    if (error.response?.status === 403) {
      // Forbidden - redirect to unauthorized page
      window.location.href = '/unauthorized';
    }
    
    return Promise.reject(error);
  }
);

// Helper function for handling API errors
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    return error.response.data.message || 
           error.response.data.error || 
           `Server error: ${error.response.status}`;
  } else if (error.request) {
    // Request made but no response received
    return 'Network error. Please check your connection.';
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred.';
  }
};

export default api;