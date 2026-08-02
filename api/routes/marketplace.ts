import { CreateMarketPlaceRequest } from '@/types/marketplace';
import apiClient from '../interceptor';

export const getMarketplaceProducts = async (page = 1, limit = 10) => {
  const { data } = await apiClient.get(`/marketplace/products?page=${page}&limit=${limit}`);
  return data;
};

export const getMarketplaceProduct = async (id: string) => {
  const { data } = await apiClient.get(`/marketplace/products/${id}`);
  return data;
};

export const createMarketplaceProduct = async (payload: CreateMarketPlaceRequest) => {
  const { data } = await apiClient.post('/marketplace/products', payload);
  return data;
};

export const addMarketplaceReview = async (productId: string, payload: { rating: number; comment?: string; image?: string }) => {
  const { data } = await apiClient.post(`/marketplace/products/${productId}/reviews`, payload);
  return data;
};

export const checkoutMarketplace = async (items: { productId: string; qty: number }[]) => {
  const { data } = await apiClient.post('/marketplace/checkout', { items });
  return data;
};
