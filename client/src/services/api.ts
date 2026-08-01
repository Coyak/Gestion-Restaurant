import axios from 'axios';
import type { RestaurantConfig, Category, Product, Reservation, User } from '../types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Config / White-Label API
export const getConfig = async (): Promise<RestaurantConfig> => {
  const response = await api.get('/config');
  return response.data;
};

export const updateConfig = async (configData: Partial<RestaurantConfig>): Promise<RestaurantConfig> => {
  const response = await api.put('/config', configData);
  return response.data;
};

// Auth API
export const loginApi = async (credentials: { email: string; password: string }) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const logoutApi = async () => {
  const response = await api.post('/auth/logout');
  return response.data;
};

export const getMeApi = async (): Promise<User> => {
  const response = await api.get('/auth/me');
  return response.data;
};

// Category API
export const getCategoriesApi = async (): Promise<Category[]> => {
  const response = await api.get('/categories');
  return response.data;
};

export const createCategoryApi = async (category: { name: string; slug?: string; order?: number }): Promise<Category> => {
  const response = await api.post('/categories', category);
  return response.data;
};

export const updateCategoryApi = async (id: string, category: Partial<Category>): Promise<Category> => {
  const response = await api.put(`/categories/${id}`, category);
  return response.data;
};

export const deleteCategoryApi = async (id: string) => {
  const response = await api.delete(`/categories/${id}`);
  return response.data;
};

// Product API
export const getProductsApi = async (params?: { categoryId?: string; availableOnly?: boolean; search?: string }): Promise<Product[]> => {
  const response = await api.get('/products', { params });
  return response.data;
};

export const createProductApi = async (productData: Omit<Product, 'id'>): Promise<Product> => {
  const response = await api.post('/products', productData);
  return response.data;
};

export const updateProductApi = async (id: string, productData: Partial<Product>): Promise<Product> => {
  const response = await api.put(`/products/${id}`, productData);
  return response.data;
};

export const deleteProductApi = async (id: string) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};

// Reservation API
export const createReservationApi = async (reservationData: Omit<Reservation, 'id' | 'status'>): Promise<{ message: string; reservation: Reservation }> => {
  const response = await api.post('/reservations', reservationData);
  return response.data;
};

export const getReservationsApi = async (status?: string): Promise<Reservation[]> => {
  const response = await api.get('/reservations', { params: { status } });
  return response.data;
};

export const updateReservationStatusApi = async (id: string, status: string): Promise<Reservation> => {
  const response = await api.patch(`/reservations/${id}/status`, { status });
  return response.data;
};
