import { useToastStore } from '@/store/toastStore';
import type { BurntAlertParams, ToastOptions, ToastPreset } from '@/types/toast';
import * as RealBurnt from 'burnt';

export type { BurntAlertParams, BurntToastParams, ToastOptions, ToastPreset } from '@/types/toast';

export const toast = (options: ToastOptions) => {
  const { title, message, preset = 'done', duration = 3.5 } = options;

  const resolvedPreset: ToastPreset =
    preset === 'error'
      ? 'error'
      : preset === 'done' || preset === 'success'
        ? 'done'
        : preset === 'warn' || preset === 'warning'
          ? 'warn'
          : preset === 'info'
            ? 'info'
            : 'custom';

  useToastStore.getState().showToast({
    title,
    message,
    preset: resolvedPreset,
    duration,
  });
};

export const alert = (options: BurntAlertParams) => {
  return RealBurnt.alert(options);
};

export const dismissAllAlerts = () => {
  useToastStore.setState({ toasts: [] });
  return RealBurnt.dismissAllAlerts();
};

export const Burnt = {
  toast,
  alert,
  dismissAllAlerts,
};

export default Burnt;
