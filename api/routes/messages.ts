import apiClient from '@/api/interceptor';

// ─── Messages & Conversations ─────────────────────────────────────────────

export const getConversationsRequest = async (params?: { page?: number; limit?: number; search?: string }) => {
  const { data } = await apiClient.get('/messages/conversations', { params });
  return data;
};

export const getMessagesRequest = async (
  conversationId: string,
  params?: { page?: number; limit?: number; search?: string }
) => {
  const { data } = await apiClient.get(`/messages/conversations/${conversationId}`, { params });
  return data;
};

export const sendMessageRequest = async (payload: {
  receiverId: string;
  content: string;
  mediaUrl?: string;
  attachmentType?: string;
  metadata?: any;
}) => {
  const { data } = await apiClient.post('/messages', payload);
  return data;
};

export const getUnreadMessagesCountRequest = async () => {
  const { data } = await apiClient.get('/messages/unread-count');
  return data;
};
