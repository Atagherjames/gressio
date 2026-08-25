import apiClient from '@/api/interceptor';
import { NewsArticle } from '@/types/advert';

export const getCampusNewsRequest = async (category?: string): Promise<NewsArticle[]> => {
  const { data } = await apiClient.get('/news', {
    params: category && category !== 'ALL' ? { category } : {},
  });
  return data.data || data;
};

export const getNewsByIdRequest = async (id: string): Promise<NewsArticle> => {
  const { data } = await apiClient.get(`/news/${id}`);
  return data.data || data;
};
