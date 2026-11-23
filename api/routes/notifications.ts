import apiClient from '@/api/interceptor';
import { RegisterPushTokenPayload } from '@/types/notification';

// ─── Notifications ────────────────────────────────────────────────────────

export const getNotificationsRequest = async (params?: { page?: number; limit?: number; type?: string; isRead?: boolean }) => {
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

export const getGlobalAnnouncementRequest = async () => {
  const { data } = await apiClient.get('/notifications/global');
  return data;
};

export const deleteNotificationRequest = async (id: string) => {
  const { data } = await apiClient.delete(`/notifications/${id}`);
  return data;
};

// ─── Push Tokens ──────────────────────────────────────────────────────────

export const registerPushTokenRequest = async (payload: RegisterPushTokenPayload) => {
  const { data } = await apiClient.post('/notifications/push-token', payload);
  return data;
};

export const unregisterPushTokenRequest = async (token: string) => {
  const { data } = await apiClient.delete('/notifications/push-token', {
    data: { token },
  });
  return data;
};
