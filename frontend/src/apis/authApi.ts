import axios from 'axios';
import type { ApiEnvelope, AuthPayload, LoginCredentials, SignupData, User } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  async login(credentials: LoginCredentials) {
    const response = await axiosInstance.post<ApiEnvelope<AuthPayload>>('/auth/login', credentials);
    return response.data;
  },
  async signup(data: SignupData) {
    const response = await axiosInstance.post<ApiEnvelope<AuthPayload>>('/users/public-signup', {
      username: data.username,
      email: data.email,
      password: data.password,
    });
    return response.data;
  },
  async getCurrentUser() {
    const response = await axiosInstance.get<ApiEnvelope<User>>('/auth/me');
    return response.data;
  },
  async logout() {
    return Promise.resolve();
  },
};
