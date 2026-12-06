import { createContext, useState, useEffect } from 'react';
import api from '../services/api';

// Create Authentication Context
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load profile on initial application mount if token exists
  useEffect(() => {
    const fetchUserProfile = async () => {
      const token = localStorage.getItem('leadercode_token');
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get('/users/profile');
        if (response.data.success) {
          setUser(response.data.user);
        }
      } catch (error) {
        console.error('Failed to load user session:', error);
        localStorage.removeItem('leadercode_token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  // Login handler
  const login = async (email, password) => {
    const response = await api.post('/users/login', { email, password });
    if (response.data.success || response.data.token) {
      const { token, user: userData } = response.data;
      localStorage.setItem('leadercode_token', token);
      setUser(userData);
      return response.data;
    }
  };

  // Register handler
  const register = async (name, email, password) => {
    const response = await api.post('/users/register', { name, email, password });
    if (response.data.success || response.data.token) {
      const { token, user: userData } = response.data;
      localStorage.setItem('leadercode_token', token);
      setUser(userData);
      return response.data;
    }
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('leadercode_token');
    setUser(null);
  };

  // Helper to update local user state after profile edit or LeetCode sync
  const updateUser = (updatedUserData) => {
    setUser((prev) => ({ ...prev, ...updatedUserData }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
