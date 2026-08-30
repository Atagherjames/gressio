import { getGlobalAnnouncementRequest, markNotificationReadRequest } from '@/api/routes/notifications';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useSocket, useSocketEvent } from '@/hooks/useSocket';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import Spinner from 'react-native-loading-spinner-overlay';

export default function Announcement() {
  const { socket } = useSocket();
  const queryClient = useQueryClient();

  const { data: announcementData, refetch } = useQuery({
    queryKey: ['globalAnnouncementData'],
    queryFn: () => getGlobalAnnouncementRequest(),
  });

  const { mutate: markAsRead, isPending } = useMutation({
    mutationFn: markNotificationReadRequest,
    onSuccess: () => {
      refetch();
    },
  });

  useSocketEvent(socket, 'newNotification', (newNotif: any) => {
    if (newNotif?.type === 'SYSTEM' || newNotif?.type === 'system') {
      refetch();
    }
  });

  const latestAnnouncement = announcementData?.data || announcementData;
  if (!latestAnnouncement || !latestAnnouncement.title) {
    return null;
  }

  const handleDismiss = () => {
    if (latestAnnouncement?.id) {
      markAsRead(latestAnnouncement.id);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.background}>
        <Svg width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="announcementGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <Stop offset="-0.08%" stopColor="rgba(255, 0, 0, 0.65098)" />
              <Stop offset="110.78%" stopColor="rgba(86, 60, 249, 0.65098)" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#announcementGrad)" />
        </Svg>
      </View>
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <AppText style={styles.title}>Announcement</AppText>
          <TouchableOpacity onPress={handleDismiss} hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }} disabled={isPending}>
            <AppText style={{ color: COLORS.white, fontSize: 16, fontWeight: 'bold' }}>✕</AppText>
          </TouchableOpacity>
        </View>
        <Spinner visible={isPending} color={COLORS.white} />
        <AppText style={styles.bullet} numberOfLines={1}>
          {latestAnnouncement ? `• ${latestAnnouncement.title}` : '• Welcome to the Gressio community!'}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 8,
    height: 80,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    paddingHorizontal: 16,
    justifyContent: 'center',
    height: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontWeight: 'bold',
    fontSize: 16,
  },
  bullet: {
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontSize: 12,
  },
});
