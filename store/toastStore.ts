import { create } from 'zustand';
import type { ToastConfig, ToastPreset } from '@/types/toast';

export type { ToastConfig, ToastPreset } from '@/types/toast';

interface ToastState {
  toasts: ToastConfig[];
  showToast: (config: Omit<ToastConfig, 'id'>) => void;
  hideToast: (id: string) => void;
}

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],
  showToast: (config) => {
    const id = Math.random().toString(36).substring(2, 9);
    set((state) => {
      // Check if the exact same message is already being displayed to prevent duplicate popups
      const isDuplicate = state.toasts.some(
        (t) => t.message === config.message && t.title === config.title
      );
      if (isDuplicate) {
        return state;
      }

      // Keep only 1 active toast at a time so toasts never stack on top of each other
      return { toasts: [{ ...config, id }] };
    });
  },
  hideToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },
}));
