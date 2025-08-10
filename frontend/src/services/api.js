import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Core token operations
export const getTokenInfo = async () => {
  const response = await api.get('/token/info');
  return response.data;
};

export const getBalance = async (userId) => {
  const response = await api.get(`/balance/${userId}`);
  return response.data;
};

export const getTotalSupply = async () => {
  const response = await api.get('/total_supply');
  return response.data;
};

export const transferTokens = async (transferData) => {
  const response = await api.post('/transfer', transferData);
  return response.data;
};

export const mintTokens = async (mintData) => {
  const response = await api.post('/mint', mintData);
  return response.data;
};

export const getAllUsers = async () => {
  const response = await api.get('/users');
  return response.data;
};

export const registerUser = async () => {
  const response = await api.post('/register');
  return response.data;
};

// Enhanced features
export const burnTokens = async (burnData) => {
  const response = await api.post('/burn', burnData);
  return response.data;
};

export const searchUsers = async (searchData) => {
  const response = await api.post('/search', searchData);
  return response.data;
};

export const getTransactionHistory = async (userId = null) => {
  const url = userId ? `/transactions/${userId}` : '/transactions';
  const response = await api.get(url);
  return response.data;
};

export const getUserStats = async () => {
  const response = await api.get('/stats');
  return response.data;
};

export const getUserById = async (userId) => {
  const response = await api.get(`/user/${userId}`);
  return response.data;
};

// Health check
export const healthCheck = async () => {
  const response = await api.get('/');
  return response.data;
};

export default api;
