import apiClient from '@/api/interceptor';
import { CreateNewsPayload, NewsArticle } from '@/types/advert';

export const getCampusNewsRequest = async (category?: string): Promise<NewsArticle[]> => {
  const { data } = await apiClient.get('/news', {
    params: category && category !== 'ALL' ? { category } : {},
  });
  console.log('--- GET CAMPUS NEWS RESPONSE ---', data);
  return data.data || data;
};

export const getNewsByIdRequest = async (id: string): Promise<NewsArticle> => {
  const { data } = await apiClient.get(`/news/${id}`);
  return data.data || data;
};

export const createNewsRequest = async (payload: CreateNewsPayload): Promise<NewsArticle> => {
  const { data } = await apiClient.post('/news', payload);
  return data.data || data;
};
