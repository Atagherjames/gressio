import apiClient from '@/api/interceptor';
import { AdCampaign, AdPlacement, CreateAdPayload } from '@/types/advert';

export const getFeedAdsRequest = async (placement?: AdPlacement): Promise<AdCampaign[]> => {
  const { data } = await apiClient.get('/ads/feed', {
    params: placement ? { placement } : {},
  });
  return data.data || data;
};

export const getAdByIdRequest = async (id: string): Promise<AdCampaign> => {
  const { data } = await apiClient.get(`/ads/${id}`);
  return data.data || data;
};

export const createAdRequest = async (payload: CreateAdPayload): Promise<AdCampaign> => {
  const { data } = await apiClient.post('/ads', payload);
  return data.data || data;
};

export const updateAdRequest = async (id: string, payload: Partial<CreateAdPayload>): Promise<AdCampaign> => {
  const { data } = await apiClient.put(`/ads/${id}`, payload);
  return data.data || data;
};

export const deleteAdRequest = async (id: string): Promise<{ success: boolean }> => {
  const { data } = await apiClient.delete(`/ads/${id}`);
  return data.data || data;
};

export const recordAdInteractionRequest = async (
  adId: string,
  interactionType: 'IMPRESSION' | 'CLICK' | 'SWIPE_UP'
) => {
  const { data } = await apiClient.post(`/ads/${adId}/interact`, { interactionType });
  return data.data || data;
};
