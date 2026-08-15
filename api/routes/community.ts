import apiClient from '../interceptor';

export const getCommunities = async (isChannel: boolean = false, q?: string) => {
  const { data } = await apiClient.get('/community', {
    params: { channel: isChannel, ...(q ? { q } : {}) }
  });
  return data;
};

export const getCommunityTrends = async () => {
  const { data } = await apiClient.get('/community/trends');
  return data;
};

export const joinCommunity = async (communityId: string) => {
  const { data } = await apiClient.post(`/community/${communityId}/join`);
  return data;
};
