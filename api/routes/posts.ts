import apiClient from '@/api/interceptor';
// ─── Posts & Feed ─────────────────────────────────────────────────────────

export const getTrendsFeedRequest = async (page: number = 1) => {
  const { data } = await apiClient.get('/posts/trends', { params: { page } });
  return data.data;
};

export const getClipsFeedRequest = async (page: number = 1) => {
  const { data } = await apiClient.get('/posts/clips', { params: { page } });
  return data.data;
};

export const getUserFeedRequest = async (username: string, tab: string = 'ALL', page: number = 1) => {
  const { data } = await apiClient.get(`/posts/user/${username}`, {
    params: { tab, page },
  });
  return data.data;
};

export const getCommunityPostsRequest = async (communityId: string, page: number = 1) => {
  const { data } = await apiClient.get(`/posts/community/${communityId}`, {
    params: { page },
  });
  return data.data;
};

export const createPostRequest = async (payload: {
  type?: 'POST' | 'CLIP';
  title?: string;
  description?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  mediaUrls?: string[];
  communityId?: string;
}) => {
  const { data } = await apiClient.post('/posts', payload);
  return data;
};

export const deletePostRequest = async (postId: string) => {
  const { data } = await apiClient.delete(`/posts/${postId}`);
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
  return data.data;
};

export const addPostCommentRequest = async (postId: string, content: string, mediaUrl?: string) => {
  const { data } = await apiClient.post(`/posts/${postId}/comments`, { content, mediaUrl });
  return data;
};

export const deletePostCommentRequest = async (postId: string, commentId: string) => {
  const { data } = await apiClient.delete(`/posts/${postId}/comments/${commentId}`);
  return data;
};
