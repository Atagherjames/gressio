import apiClient from '@/api/interceptor';

// ─── Posts & Feed ─────────────────────────────────────────────────────────

export const getUserFeedRequest = async (username: string, tab: string = 'ALL') => {
  const { data } = await apiClient.get(`/posts/user/${username}`, {
    params: { tab },
  });
  return data;
};

export const createPostRequest = async (payload: {
  type?: 'POST' | 'CLIP';
  title?: string;
  description?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
}) => {
  const { data } = await apiClient.post('/posts', payload);
  return data;
};

export const likePostRequest = async (postId: string) => {
  const { data } = await apiClient.post(`/posts/${postId}/like`);
  return data;
};

export const savePostRequest = async (postId: string) => {
  const { data } = await apiClient.post(`/posts/${postId}/save`);
  return data;
};
