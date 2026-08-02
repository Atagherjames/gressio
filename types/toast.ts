import * as RealBurnt from 'burnt';

export type ToastPreset = 'done' | 'error' | 'info' | 'warn' | 'custom' | 'none';

export interface ToastConfig {
  id: string;
  title: string;
  message?: string;
  preset?: ToastPreset;
  duration?: number;
}

export type BurntToastParams = Parameters<typeof RealBurnt.toast>[0];
export type BurntAlertParams = Parameters<typeof RealBurnt.alert>[0];

export interface ToastOptions {
  title: string;
  message?: string;
  preset?: ToastPreset | string;
  duration?: number;
  from?: 'top' | 'bottom';
  haptic?: 'success' | 'warning' | 'error' | 'none';
  shouldDismissByDrag?: boolean;
  layout?: any;
  icon?: any;
}

export interface ToastState {
  toasts: ToastConfig[];
  showToast: (config: Omit<ToastConfig, 'id'>) => void;
  hideToast: (id: string) => void;
}
