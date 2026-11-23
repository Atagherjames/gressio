import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { registerPushTokenRequest, unregisterPushTokenRequest } from '@/api/routes/notifications';
import { PushTokenResult, PushNotificationData } from '@/types/notification';

const PUSH_TOKEN_STORAGE_KEY = 'GRESSIO_ACTIVE_PUSH_TOKEN';

// Configure foreground notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
    priority: Notifications.AndroidNotificationPriority.HIGH,
  }),
});

/**
 * Register device for push notifications (FCM on Android, APNs on iOS)
 */
async function registerDevicePushToken(): Promise<PushTokenResult | null> {
  if (!Device.isDevice) {
    console.log('[Push] Push notifications require a physical device.');
    return null;
  }

  // Set up Android High-Priority Channel (required for Android 8.0+)
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'General Notifications',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#2563EB',
      sound: 'default',
      enableVibrate: true,
      showBadge: true,
    });
  }

  // Request Permissions
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    console.warn('[Push] Push notification permission denied.');
    return null;
  }

  try {
    // 1. Try obtaining native device token (FCM on Android, APNs on iOS)
    const deviceTokenData = await Notifications.getDevicePushTokenAsync();
    if (deviceTokenData?.data) {
      return {
        token: deviceTokenData.data,
        provider: deviceTokenData.type === 'fcm' ? 'fcm' : 'apns',
      };
    }
  } catch (err) {
    console.log('[Push] Native device token not available, falling back to Expo token:', err);
  }

  try {
    // 2. Fallback to Expo Push Token
    const projectId =
      Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;

    const expoTokenData = await Notifications.getExpoPushTokenAsync({
      projectId,
    });

    if (expoTokenData?.data) {
      return {
        token: expoTokenData.data,
        provider: 'expo',
      };
    }
  } catch (err) {
    console.error('[Push] Failed to obtain Expo push token:', err);
  }

  return null;
}

/**
 * Securely revoke and unregister token on logout
 */
export async function unregisterDevicePushToken(): Promise<void> {
  try {
    const cachedToken = await SecureStore.getItemAsync(PUSH_TOKEN_STORAGE_KEY);
    if (cachedToken) {
      await unregisterPushTokenRequest(cachedToken).catch(() => {});
      await SecureStore.deleteItemAsync(PUSH_TOKEN_STORAGE_KEY);
      console.log('[Push] Device push token deregistered on logout.');
    }
  } catch (error) {
    console.error('[Push] Error revoking push token:', error);
  }
}

/**
 * Hook for managing push notification lifecycle, token synchronization, and deep linking
 */
export function usePushNotifications(isAuthenticated: boolean) {
  const [pushToken, setPushToken] = useState<string | null>(null);
  const notificationListener = useRef<Notifications.EventSubscription | null>(null);
  const responseListener = useRef<Notifications.EventSubscription | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isAuthenticated) return;

    let isMounted = true;

    // 1. Fetch & Register Token
    registerDevicePushToken().then(async (result) => {
      if (!isMounted || !result?.token) return;

      setPushToken(result.token);

      try {
        const cachedToken = await SecureStore.getItemAsync(PUSH_TOKEN_STORAGE_KEY);

        // Avoid unnecessary network calls if token hasn't changed
        if (cachedToken !== result.token) {
          await registerPushTokenRequest({
            token: result.token,
            platform: Platform.OS,
            provider: result.provider,
          });

          await SecureStore.setItemAsync(PUSH_TOKEN_STORAGE_KEY, result.token);
          console.log('[Push] Successfully registered push token with backend.');
        }
      } catch (err) {
        console.error('[Push] Failed to sync push token with backend:', err);
      }
    });

    // 2. Foreground Notification Listener
    notificationListener.current = Notifications.addNotificationReceivedListener((notification) => {
      console.log('[Push] Foreground notification received:', notification.request.content.title);

      // Invalidate React Query caches so UI updates immediately
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['unreadNotificationsCount'] });
    });

    // 3. Notification Tap / Interaction (Deep Link Handler)
    responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
      const data = (response.notification.request.content.data || {}) as PushNotificationData;
      console.log('[Push] Notification tapped with payload:', data);

      if (data?.url && typeof data.url === 'string') {
        router.push(data.url as any);
      } else if (data?.courseId) {
        router.push(`/(tabs)/courses` as any);
      } else if (data?.postId) {
        router.push(`/(tabs)/community/post/${data.postId}` as any);
      } else {
        router.push('/(tabs)/notification' as any);
      }
    });

    return () => {
      isMounted = false;
      notificationListener.current && notificationListener.current.remove();
      responseListener.current && responseListener.current.remove();
    };
  }, [isAuthenticated, queryClient]);

  return { pushToken };
}
