import apiClient from '@/api/interceptor';
// ─── Posts & Feed ─────────────────────────────────────────────────────────

export const getTrendsFeedRequest = async (page: number = 1) => {
  const { data } = await apiClient.get('/posts/trends', { params: { page } });
  return data;
};

export const getClipsFeedRequest = async (page: number = 1) => {
  const { data } = await apiClient.get('/posts/clips', { params: { page } });
  return data;
};

export const getUserFeedRequest = async (username: string, tab: string = 'ALL', page: number = 1) => {
  const { data } = await apiClient.get(`/posts/user/${username}`, {
    params: { tab, page },
  });
  return data;
};

export const createPostRequest = async (payload: {
  type?: 'POST' | 'CLIP';
  title?: string;
  description?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  mediaUrls?: string[];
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

export const getPostRequest = async (postId: string) => {
  const { data } = await apiClient.get(`/posts/${postId}`);
  return data.data;
};

export const getPostCommentsRequest = async (postId: string, page: number = 1) => {
  const { data } = await apiClient.get(`/posts/${postId}/comments`, { params: { page } });
  return data;
};

export const addPostCommentRequest = async (postId: string, content: string) => {
  const { data } = await apiClient.post(`/posts/${postId}/comments`, { content });
  return data;
};
