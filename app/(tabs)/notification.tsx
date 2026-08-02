import { getNotificationsRequest, markAllNotificationsReadRequest } from '@/api/routes/notifications';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useSocket, useSocketEvent } from '@/hooks/useSocket';
import { useTabStore } from '@/store/tabStore';
import { Ionicons } from '@expo/vector-icons';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import Bank from "../../assets/images/icons/bank-card.svg";
import Message from "../../assets/images/icons/message.svg";

const MessageMedia = ({ source }: { source: any }) => {
  const url = typeof source === 'string' ? source : source?.uri;
  const isVideo = typeof url === 'string' && url.match(/\.(mp4|mov|webm)$/i);

  if (isVideo) {
    const player = useVideoPlayer(url, player => {
      player.loop = true;
    });
    return (
      <VideoView
        style={styles.messageImage}
        player={player}
        allowsFullscreen
      />
    );
  }

  return (
    <Image
      source={typeof source === 'string' ? { uri: source } : source}
      style={styles.messageImage}
      resizeMode="cover"
    />
  );
};

const Index = () => {
  const { tab } = useLocalSearchParams<{ tab?: string }>();
  const { activeTab: storeActiveTab } = useTabStore();
  const [activeTab, setActiveTab] = useState<'message' | 'notification'>(
    tab === 'message' ? 'message' : 'notification'
  );

  useEffect(() => {
    if (tab === 'message' || tab === 'notification') {
      setActiveTab(tab);
    }
  }, [tab]);

  const { socket } = useSocket();
  const queryClient = useQueryClient();

  const { data: notificationsRes, isLoading: isNotifsLoading, refetch: refetchNotifs } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => getNotificationsRequest({ limit: 50 }),
  });

  useEffect(() => {
    markAllNotificationsReadRequest().then(() => {
      queryClient.invalidateQueries({ queryKey: ['unreadNotificationsCount'] });
    }).catch(console.error);
  }, [queryClient]);

  useSocketEvent(socket, 'newNotification', () => {
    refetchNotifs();
  });

  const rawData = notificationsRes?.data?.data || notificationsRes?.data || notificationsRes;
  const liveNotifications = Array.isArray(rawData) ? rawData : [];
  const generalNotifs = liveNotifications.filter((n: any) => n.type !== 'MESSAGE' && n.type !== 'message');
  const messageNotifs = liveNotifications.filter((n: any) => n.type === 'MESSAGE' || n.type === 'message');

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner visible={isNotifsLoading} color={COLORS.primary} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => {
          if (storeActiveTab === 'index') {
            router.navigate('/');
          } else {
            router.navigate(`/(tabs)/${storeActiveTab}` as any);
          }
        }}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
      </View>

      <AppText style={styles.screenTitle}>Notifications</AppText>
      <View style={styles.tabs}>
        <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('message')}>
          <AppText style={[styles.tabText, activeTab === 'message' && styles.tabTextActive]}>message</AppText>
          {activeTab === 'message' && <View style={styles.tabUnderline} />}
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('notification')}>
          <AppText style={[styles.tabText, activeTab === 'notification' && styles.tabTextActive]}>notification</AppText>
          {activeTab === 'notification' && <View style={styles.tabUnderline} />}
        </TouchableOpacity>
      </View>

      {activeTab === 'notification' ? (
        <FlatList
          data={generalNotifs}
          keyExtractor={(item, idx) => item.id || String(idx)}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconCircle}>
                <Ionicons name="notifications-off-outline" size={38} color="#A0AEC0" />
              </View>
              <AppText style={styles.emptyTitle}>No Notifications Yet</AppText>
              <AppText style={styles.emptySubtitle}>
                You’re all caught up! Course updates, milestones, and system announcements will appear right here.
              </AppText>
            </View>
          )}
          renderItem={({ item }) => (
            <View style={styles.notificationCard}>
              <View style={styles.notificationIconWrap}>
                {item.type === 'TRANSACTION' || item.type === 'bank' ? (
                  <Bank height={20} width={20} />
                ) : (
                  <Message height={20} width={20} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <AppText style={styles.notificationTitle} numberOfLines={1}>{item.title}</AppText>
                {item.body ? (
                  <AppText style={[styles.notificationTime, { color: '#4A5568', marginTop: 2, fontWeight: '500' }]} numberOfLines={2}>
                    {item.body}
                  </AppText>
                ) : null}
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                  <Ionicons name="time-outline" size={16} color={COLORS.grey} style={{ marginRight: 4 }} />
                  <AppText style={styles.notificationTime}>
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleDateString() + ' • ' + new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      : item.time || 'Just now'}
                  </AppText>
                </View>
              </View>
            </View>
          )}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <FlatList
          data={messageNotifs}
          keyExtractor={(item, idx) => item.id || String(idx)}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconCircle}>
                <Ionicons name="chatbubble-ellipses-outline" size={38} color="#A0AEC0" />
              </View>
              <AppText style={styles.emptyTitle}>No Campus Messages</AppText>
              <AppText style={styles.emptySubtitle}>
                Your inbox is quiet right now. Direct messages and tutor feedback will appear here when you receive them.
              </AppText>
            </View>
          )}
          renderItem={({ item }) => (
            <View style={styles.messageCard}>
              <View style={styles.avatarWrap}>
                <View style={styles.avatar} />
              </View>
              <View style={{ flex: 1 }}>
                <AppText style={styles.messageTitle}>{item.name || item.title || 'Campus Message'}</AppText>
                {/* <AppText style={styles.messageStatus}>{item.online !== false ? 'Online' : 'Offline'}</AppText> */}
                <AppText style={styles.messageText}>{item.message || item.body || ''}</AppText>
                {item.image ? (
                  <MessageMedia source={item.image} />
                ) : null}
              </View>
              <AppText style={styles.messageTime}>
                {item.createdAt
                  ? new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  : item.time || 'Just now'}
              </AppText>
            </View>
          )}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 6,
    backgroundColor: 'transparent',
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: 18,
    marginTop: 5,
    marginBottom: 10,
    fontFamily: FONTS.opensan,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 14,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 5,
  },
  tabText: {
    fontSize: 16,
    color: COLORS.grey,
    fontWeight: '600',
    fontFamily: FONTS.opensan,
  },
  tabTextActive: {
    color: COLORS.primary,
  },
  tabUnderline: {
    marginTop: 4,
    height: 4,
    width: 36,
    borderRadius: 3,
    backgroundColor: COLORS.blue,
  },
  listContainer: {
    paddingHorizontal: 14,
    paddingBottom: 90,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    shadowColor: '#22263D10',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 2,
  },
  notificationIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.milky,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },
  notificationTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 4,
    fontFamily: FONTS.opensan,
  },
  notificationTime: {
    fontSize: 12,
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
  },
  messageCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    shadowColor: '#22263D10',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 2,
  },
  avatarWrap: {
    marginRight: 12,
    marginTop: 4,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#D8FFEF",
  },
  online: {
    borderWidth: 2,
    borderColor: '#D8FFEF',
  },
  messageTitle: {
    fontWeight: '700',
    fontSize: 15,
    color: COLORS.primary,
    marginBottom: 2,
    fontFamily: FONTS.opensan,
  },
  messageStatus: {
    fontWeight: '400',
    fontSize: 12,
    color: '#3FCF4C',
    marginBottom: 2,
    fontFamily: FONTS.opensan,
  },
  messageText: {
    fontSize: 13,
    color: COLORS.grey,
    marginBottom: 6,
    marginTop: 2,
    fontFamily: FONTS.opensan,
  },
  messageImage: {
    alignSelf: 'stretch',
    aspectRatio: 1.6,
    borderRadius: 6,
    marginTop: 6,
  },
  messageTime: {
    fontSize: 12,
    color: COLORS.grey,
    alignSelf: 'flex-start',
    marginLeft: 8,
    fontWeight: '500',
    fontFamily: FONTS.opensan,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  emptyIconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 8,
    fontFamily: FONTS.opensan,
  },
  emptySubtitle: {
    fontSize: 13,
    color: COLORS.grey,
    textAlign: 'center',
    lineHeight: 18,
    fontFamily: FONTS.opensan,
  },
});

export default Index;
