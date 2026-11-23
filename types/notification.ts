export interface RegisterPushTokenPayload {
  token: string;
  platform?: 'android' | 'ios' | 'web' | string;
  provider?: 'fcm' | 'expo' | 'apns' | string;
}

export interface PushNotificationData {
  url?: string;
  courseId?: string;
  postId?: string;
  id?: string;
  type?: string;
  [key: string]: any;
}

export interface PushTokenResult {
  token: string;
  provider: 'fcm' | 'expo' | 'apns' | string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  type: string;
  title: string;
  body: string;
  image?: string | null;
  isRead: boolean;
  createdAt: string | Date;
}
