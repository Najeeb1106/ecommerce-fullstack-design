import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const savedToken = localStorage.getItem('shophub_token');
      const savedUser = localStorage.getItem('shophub_user');
      
      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
        
        // Quietly refresh profile to verify token validity
        try {
          const res = await authAPI.profile();
          if (res.data?.success) {
            const freshUser = res.data.data;
            setUser(freshUser);
            localStorage.setItem('shophub_user', JSON.stringify(freshUser));
          }
        } catch (error) {
          // Token expired or invalid
          console.error("Session expired:", error);
          logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await authAPI.login({ email, password });
      if (res.data?.success) {
        const { token, ...userData } = res.data.data;
        setToken(token);
        setUser(userData);
        localStorage.setItem('shophub_token', token);
        localStorage.setItem('shophub_user', JSON.stringify(userData));
        return { success: true, message: res.data.message };
      }
      return { success: false, message: res.data?.message || 'Login failed' };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Invalid credentials or server error' 
      };
    }
  };

  const register = async (name, email, password) => {
    try {
      const res = await authAPI.register({ name, email, password });
      if (res.data?.success) {
        const { token, ...userData } = res.data.data;
        setToken(token);
        setUser(userData);
        localStorage.setItem('shophub_token', token);
        localStorage.setItem('shophub_user', JSON.stringify(userData));
        return { success: true, message: res.data.message };
      }
      return { success: false, message: res.data?.message || 'Registration failed' };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed. Try again.' 
      };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('shophub_token');
    localStorage.removeItem('shophub_user');
  };

  const updateProfile = async (profileData) => {
    try {
      const res = await authAPI.updateProfile(profileData);
      if (res.data?.success) {
        const { token: newToken, ...userData } = res.data.data;
        setUser(userData);
        localStorage.setItem('shophub_user', JSON.stringify(userData));
        if (newToken) {
          setToken(newToken);
          localStorage.setItem('shophub_token', newToken);
        }
        return { success: true, message: res.data.message };
      }
      return { success: false, message: res.data?.message || 'Update failed' };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Profile update failed.' 
      };
    }
  };

  const isAuthenticated = !!token;
  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, token, loading, isAuthenticated, isAdmin, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
