import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import Checkbox from 'expo-checkbox';
import { Href, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

import ScreenWrapper from '@/components/ScreenWrapper';
// SVG imports
import Book from '@/assets/images/icons/book.svg';
import Gist from '@/assets/images/icons/gist.svg';
import Heart from '@/assets/images/icons/heart.svg';
import People from '@/assets/images/icons/people.svg';
import Play from '@/assets/images/icons/play.svg';
import Speaker from '@/assets/images/icons/speaker.svg';

const TASKS = [
  { text: 'Visit a Friend' },
  { text: 'Item 2' },
  { text: 'Item 3' },
  { text: 'Item 4' },
];

const BUTTONS = [
  { label: 'MATERIALS', icon: <Book height={28} width={28} color="#fff" />, route: '/(tabs)/material' },
  { label: 'CAMPUS GIST', icon: <Gist height={28} width={28} color="#fff" />, route: '/news' },
  { label: 'MY SPACE', icon: <Heart height={28} width={28} color="#fff" />, route: '/(tabs)/space' },
  { label: 'CLIPS', icon: <Play height={28} width={28} color="#fff" />, route: '/' },
  { label: 'COMMUNITY', icon: <People height={28} width={28} color="#fff" />, route: '/(tabs)/space/community' },
  { label: 'MARKET PLACE', icon: <Speaker height={28} width={28} color="#fff" />, route: '/(advert)/main' },
];

import { getNotificationsRequest } from '@/api/routes/notifications';
import { useSocket, useSocketEvent } from '@/hooks/useSocket';
import { useAuthStore } from '@/store/auth';
import { useQuery } from '@tanstack/react-query';
import Spinner from 'react-native-loading-spinner-overlay';

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { socket } = useSocket();

  const { data: notificationsRes, isLoading: isNotifsLoading, refetch: refetchNotifs } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => getNotificationsRequest({ limit: 10 }),
  });

  useSocketEvent(socket, 'newNotification', () => {
    refetchNotifs();
  });

  const rawNotifs = notificationsRes?.data?.data || notificationsRes?.data || notificationsRes;
  const notificationsList = Array.isArray(rawNotifs) ? rawNotifs : [];

  const [checkedTasks, setCheckedTasks] = useState(
    TASKS.map(() => false)
  );

  const toggleTask = (index: number) => {
    setCheckedTasks(prev =>
      prev.map((v, i) => (i === index ? !v : v))
    );
  };

  const displayName = user?.username || user?.identifier?.split('@')[0] || 'Student';

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <Spinner visible={isNotifsLoading} color={COLORS.primary} />
      {/* Header */}
      <View style={styles.headerBar}>
        <TouchableOpacity style={styles.row} activeOpacity={0.8} onPress={() => router.push('/space/settings')}>
          {user?.profileImage ? (
            <Image source={{ uri: user.profileImage }} style={{ width: 28, height: 28, borderRadius: 14 }} />
          ) : (
            <MaterialIcons name="account-circle" size={28} color={COLORS.primary} />
          )}
          <AppText style={styles.headerTitle}>Hi {displayName}</AppText>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/space/settings')}>
          <Feather name="settings" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Reminder + Notification card */}
        <View style={styles.topCardWrapper}>
          {/* REMINDER COLUMN */}
          <View style={styles.reminderSection}>
            <AppText style={styles.reminderTitle}>REMINDER</AppText>

            {TASKS.map((task, idx) => (
              <View key={idx} style={styles.reminderItem}>
                <Checkbox
                  style={styles.checkbox}
                  value={checkedTasks[idx]}
                  onValueChange={() => toggleTask(idx)}
                  color={checkedTasks[idx] ? '#9EA8FF' : undefined}
                />
                <AppText style={styles.reminderItemText}>{task.text}</AppText>
              </View>
            ))}
          </View>

          {/* VERTICAL DIVIDER */}
          <View style={styles.verticalDivider} />

          {/* NOTIFICATION COLUMN */}
          <TouchableOpacity
            style={styles.notificationSection}
            activeOpacity={0.85}
            onPress={() => router.push('/(tabs)/explore/notification' as Href)}
          >
            <View style={styles.notificationTitleContainer}>
              <AppText style={styles.notificationTitle}>NOTIFICATION</AppText>
            </View>

            <View style={styles.notificationList}>
              {isNotifsLoading ? (
                <AppText style={styles.notificationText}>• Loading updates...</AppText>
              ) : notificationsList.length > 0 ? (
                <>
                  {notificationsList.slice(0, 6).map((item: any, idx: number) => (
                    <AppText key={item.id || idx} style={styles.notificationText} numberOfLines={1}>
                      • {item.title || item.name || 'Campus Announcement'}
                    </AppText>
                  ))}
                  <AppText style={[styles.notificationText, { color: '#8BA0E8', marginTop: 6, fontStyle: 'italic', fontSize: 11 }]}>
                    {notificationsList.length > 6
                      ? `Tap to view all (${notificationsList.length})`
                      : 'Tap to view details'}
                  </AppText>
                </>
              ) : (
                <AppText style={styles.notificationText}>• No notifications yet</AppText>
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* Main buttons */}
        <View style={styles.buttonGrid}>
          {BUTTONS.map((btn, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.gridBtn}
              onPress={() => {
                if (btn.route) {
                  router.navigate(btn.route as Href);
                }
              }}
              activeOpacity={0.85}
            >
              {btn.icon}
              <AppText style={styles.mainBtnText}>{btn.label}</AppText>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const CARD_BG = '#111321';

const styles = StyleSheet.create({
  headerBar: {
    backgroundColor: COLORS.milky,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    paddingHorizontal: 14,
    paddingBottom: 10,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: {
    marginLeft: 10,
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: 'bold',
  },

  topCardWrapper: {
    flexDirection: 'row',
    backgroundColor: CARD_BG,
    marginTop: 4,
    marginBottom: 18,
    paddingVertical: 12,
    paddingHorizontal: 10,
  },

  /* REMINDER (left) */
  reminderSection: {
    flex: 1,
    alignItems: 'center',
  },
  reminderTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 10,
    textAlign: 'center',
    fontFamily: FONTS.opensan,
  },
  reminderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "#EEF0FF",
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginBottom: 6,
    width: '100%',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#C8C5CB',
    marginRight: 8,
  },
  reminderItemText: {
    color: "#180E25",
    fontSize: 11,
    fontFamily: FONTS.opensan,
  },

  /* VERTICAL DIVIDER */
  verticalDivider: {
    width: 1,
    backgroundColor: COLORS.grey,
    marginHorizontal: 10,
  },



  notificationSection: {
    flex: 1,
  },

  // white bar with centered title
  notificationTitleContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    paddingVertical: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationTitle: {
    color: '#111321',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
    textAlign: 'center',
  },

  // bordered container for list
  notificationList: {
    borderWidth: 1,
    borderColor: '#4A4F6C',
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  notificationText: {
    color: '#D6D7F5',
    fontSize: 12,
    marginBottom: 2,
    fontFamily: FONTS.opensan,

  },



  /* main buttons */
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 10,
    paddingHorizontal: 14,
  },
  gridBtn: {
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    marginHorizontal: 10,
    elevation: 2,
    shadowColor: COLORS.primary,
    width: '38%',
    aspectRatio: 1,
    backgroundColor: CARD_BG,
  },
  mainBtnText: {
    marginTop: 10,
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
    letterSpacing: 1,
    fontFamily: FONTS.opensan,
  },
});
