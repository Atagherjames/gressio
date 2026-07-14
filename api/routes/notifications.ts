import apiClient from '@/api/interceptor';

// ─── Notifications ────────────────────────────────────────────────────────

export const getNotificationsRequest = async (params?: { page?: number; limit?: number }) => {
  const { data } = await apiClient.get('/notifications', { params });
  return data;
};

export const markNotificationReadRequest = async (id: string) => {
  const { data } = await apiClient.patch(`/notifications/${id}/read`);
  return data;
};

export const markAllNotificationsReadRequest = async () => {
  const { data } = await apiClient.patch('/notifications/read-all');
  return data;
};

export const getUnreadNotificationsCountRequest = async () => {
  const { data } = await apiClient.get('/notifications/unread-count');
  return data;
};

export const deleteNotificationRequest = async (id: string) => {
  const { data } = await apiClient.delete(`/notifications/${id}`);
  return data;
};
