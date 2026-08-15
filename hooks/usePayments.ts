import { initializePayment, verifyPayment } from '@/api/routes/payments';
import * as Burnt from '@/utils/toast';
import { useMutation } from '@tanstack/react-query';


export const useInitializePayment = () => {
  return useMutation({
    mutationFn: (payload: { type: 'COURSE_PURCHASE'; courseId?: string }) => {
      return initializePayment(payload);
    },
    onSuccess: (data) => {
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? error?.message ?? 'Failed to initialize payment.';
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
    },
  });
};

export const useVerifyPayment = () => {
  return useMutation({
    mutationFn: (payload: { txRef: string; flwTransactionId?: string }) => {
      return verifyPayment(payload);
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? error?.message ?? 'Failed to verify payment.';
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
    },
  });
};
