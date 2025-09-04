import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      if (token) {
        const response = await api.get('/user');
        setUser(response.data);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('auth_token');
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      // First get CSRF cookie for Sanctum
      await api.get('/sanctum/csrf-cookie');
      
      // Then attempt login
      const response = await api.post('/login', credentials);
      
      if (response.data.token) {
        localStorage.setItem('auth_token', response.data.token);
        setUser(response.data.user);
        return { success: true, data: response.data };
      }
      
      return { success: false, message: 'Login failed' };
      
    } catch (error) {
      const message = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Login failed. Please check your credentials.';
      return { 
        success: false, 
        message 
      };
    }
  };

  const logout = async () => {
    try {
      await api.post('/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      localStorage.removeItem('auth_token');
    }
  };

  const hasRole = (roleName) => {
    return user && user.role && user.role.userRole === roleName;
  };

  const hasAnyRole = (roleNames) => {
    return user && user.role && roleNames.includes(user.role.userRole);
  };

  const value = {
    user,
    isLoading,
    login,
    logout,
    hasRole,
    hasAnyRole
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};