import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import Checkbox from 'expo-checkbox';
import { Href, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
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
  { label: 'CAMPUS GIST', icon: <Gist height={28} width={28} color="#fff" />, route: '/' },
  { label: 'MY SPACE', icon: <Heart height={28} width={28} color="#fff" />, route: '/(tabs)/space' },
  { label: 'CLIPS', icon: <Play height={28} width={28} color="#fff" />, route: '/' },
  { label: 'COMMUNITY', icon: <People height={28} width={28} color="#fff" />, route: '/(tabs)/space/community' },
  { label: 'MARKET PLACE', icon: <Speaker height={28} width={28} color="#fff" />, route: '/(advert)/main2' },
];

import { getNotificationsRequest } from '@/api/routes/notifications';
import { useGlobalAuthActions } from '@/hooks/ctx';
import { useSocket, useSocketEvent } from '@/hooks/useSocket';
import { useAuthStore } from '@/store/auth';
import { useQuery } from '@tanstack/react-query';
import { Modal } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { signOut } = useGlobalAuthActions();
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
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const toggleTask = (index: number) => {
    setCheckedTasks(prev =>
      prev.map((v, i) => (i === index ? !v : v))
    );
  };

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      setIsSettingsOpen(false);
      await signOut();
    } finally {
      setIsLoggingOut(false);
    }
  };

  const displayName = user?.username || user?.identifier?.split('@')[0] || 'Student';

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <Spinner visible={isNotifsLoading || isLoggingOut} color={COLORS.primary} />
      {/* Header */}
      <View style={styles.headerBar}>
        <TouchableOpacity style={styles.row} activeOpacity={0.8} onPress={() => setIsSettingsOpen(true)}>
          <MaterialIcons name="account-circle" size={28} color={COLORS.primary} />
          <Text style={styles.headerTitle}>Hi {displayName}</Text>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.8} onPress={() => setIsSettingsOpen(true)}>
          <Feather name="settings" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Settings / Profile Modal */}
      <Modal
        visible={isSettingsOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsSettingsOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsSettingsOpen(false)}
        >
          <View style={styles.modalCard} onStartShouldSetResponder={() => true}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Account Settings</Text>
              <TouchableOpacity onPress={() => setIsSettingsOpen(false)}>
                <Feather name="x" size={24} color={COLORS.primary} />
              </TouchableOpacity>
            </View>

            <View style={styles.profileInfoSection}>
              <MaterialIcons name="account-circle" size={64} color={COLORS.primary} style={{ alignSelf: 'center', marginBottom: 8 }} />
              <Text style={styles.profileName}>{displayName}</Text>
              <Text style={styles.profileEmail}>{user?.identifier || 'No Email Registered'}</Text>
              {user?.university ? (
                <Text style={styles.profileUni}>🏫 {user.university}</Text>
              ) : null}
            </View>

            <TouchableOpacity
              style={styles.logoutButton}
              activeOpacity={0.85}
              onPress={handleLogout}
            >
              <Feather name="log-out" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.logoutButtonText}>LOG OUT</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Reminder + Notification card */}
        <View style={styles.topCardWrapper}>
          {/* REMINDER COLUMN */}
          <View style={styles.reminderSection}>
            <Text style={styles.reminderTitle}>REMINDER</Text>

            {TASKS.map((task, idx) => (
              <View key={idx} style={styles.reminderItem}>
                <Checkbox
                  style={styles.checkbox}
                  value={checkedTasks[idx]}
                  onValueChange={() => toggleTask(idx)}
                  color={checkedTasks[idx] ? '#9EA8FF' : undefined}
                />
                <Text style={styles.reminderItemText}>{task.text}</Text>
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
              <Text style={styles.notificationTitle}>NOTIFICATION</Text>
            </View>

            <View style={styles.notificationList}>
              {isNotifsLoading ? (
                <Text style={styles.notificationText}>• Loading updates...</Text>
              ) : notificationsList.length > 0 ? (
                <>
                  {notificationsList.slice(0, 6).map((item: any, idx: number) => (
                    <Text key={item.id || idx} style={styles.notificationText} numberOfLines={1}>
                      • {item.title || item.name || 'Campus Announcement'}
                    </Text>
                  ))}
                  <Text style={[styles.notificationText, { color: '#8BA0E8', marginTop: 6, fontStyle: 'italic', fontSize: 11 }]}>
                    {notificationsList.length > 6
                      ? `Tap to view all (${notificationsList.length})`
                      : 'Tap to view details'}
                  </Text>
                </>
              ) : (
                <Text style={styles.notificationText}>• No notifications yet</Text>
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
                  router.push(btn.route as Href);
                }
              }}
              activeOpacity={0.85}
            >
              {btn.icon}
              <Text style={styles.mainBtnText}>{btn.label}</Text>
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    width: '100%',
    backgroundColor: COLORS.milky || '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grey || '#E2E8F0',
    paddingBottom: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  profileInfoSection: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 8,
  },
  profileUni: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EF4444',
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 16,
  },
  logoutButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },
});
