import apiClient from '../interceptor';

export const initializePayment = async (data: { type: string; courseId?: string; advertId?: string; advertDurationHours?: number }) => {
  const response = await apiClient.post('/payments/initialize', data);
  return response.data;
};

export const verifyPayment = async (data: { txRef: string; flwTransactionId?: string }) => {
  const response = await apiClient.post('/payments/verify', data);
  return response.data;
};
