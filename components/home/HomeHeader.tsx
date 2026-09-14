import { getUnreadNotificationsCountRequest } from '@/api/routes/notifications';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useSocket, useSocketEvent } from '@/hooks/useSocket';
import { useAuthStore } from '@/store/auth';
import { getDisplayName } from '@/utils/user';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function HomeHeader() {
  const { user } = useAuthStore();
  const router = useRouter();
  const { socket } = useSocket();

  const { data: unreadData, refetch: refetchUnreadCount } = useQuery({
    queryKey: ['unreadNotificationsCount'],
    queryFn: () => getUnreadNotificationsCountRequest(),
  });

  useSocketEvent(socket, 'newNotification', () => {
    refetchUnreadCount();
  });

  const rawCount = unreadData?.data?.count ?? unreadData?.count ?? unreadData ?? 0;
  const notificationCount = typeof rawCount === 'number' ? rawCount : 0;

  const displayName = getDisplayName(user);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.leftSection}
        activeOpacity={0.8}
        onPress={() => router.navigate('/(tabs)/space/settings')}
      >
        {user?.profileImage ? (
          <Image
            source={{ uri: user.profileImage }}
            style={styles.avatarPlaceholder}
          />
        ) : (
          <Ionicons name="person-circle" size={44} color={COLORS.primary} />
        )}
        <AppText style={styles.greeting}>HI! {displayName}</AppText>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.bellButton}
        activeOpacity={0.8}
        onPress={() => router.navigate('/(tabs)/notification' as any)}
      >
        <Ionicons name="notifications" size={28} color={COLORS.primary} />
        {notificationCount > 0 && (
          <View style={styles.badge}>
            <AppText style={styles.badgeText}>
              {notificationCount > 99 ? '99+' : notificationCount}
            </AppText>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.blue,
  },
  greeting: {
    fontSize: 18,
    fontFamily: FONTS.opensan,
    fontWeight: '800',
    color: COLORS.primary,
  },
  bellButton: {
    position: 'relative',
    padding: 4,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.red,
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.background,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
});
