import { getGlobalAnnouncementRequest } from '@/api/routes/notifications';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useSocket, useSocketEvent } from '@/hooks/useSocket';
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

export default function Announcement() {
  const { socket } = useSocket();

  const { data: announcementData, refetch } = useQuery({
    queryKey: ['globalAnnouncementData'],
    queryFn: () => getGlobalAnnouncementRequest(),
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
        <AppText style={styles.title}>Announcement</AppText>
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
    padding: 16,
    justifyContent: 'center',
    height: '100%',
  },
  title: {
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  bullet: {
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontSize: 12,
  },
});
