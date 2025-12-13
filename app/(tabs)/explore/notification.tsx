import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Bank from "../../../assets/images/icons/bank-card.svg";
import Message from "../../../assets/images/icons/message.svg";

const notifications = [
  { type: 'bank', title: 'Successful purchase!', time: 'Just now', id: '1' },
  { type: 'message', title: 'You received a message.', time: '10 mins ago', id: '2' },
  { type: 'bank', title: 'Your invoice is ready.', time: '1 hour ago', id: '3' },
  { type: 'message', title: 'Reminder: Your course has been updated.', time: 'Yesterday', id: '4' },
];

const messages = [
  { name: 'Bert Pullman', online: true, time: '04:32 pm', message: 'Congratulations on completing the first lesson, keep up the good work!', id: 'm1', image: require("../../../assets/images/pic.png") },
  { name: 'Daniel Lawson', online: true, time: '04:32 pm', message: 'Your course has been updated, you can check the new course in your study course.', id: 'm2' },
  { name: 'Nguyen Shane', online: false, time: '12:00 am', message: 'Congratulations, you have completed your registration! Let\'s start your learning journey next.', id: 'm3', image: require("../../../assets/images/pic.png") },
];

const Index = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState<'message' | 'notification'>('notification');

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
      </View>

      <Text style={styles.screenTitle}>Notifications</Text>
      <View style={styles.tabs}>
        <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('message')}>
          <Text style={[styles.tabText, activeTab === 'message' && styles.tabTextActive]}>message</Text>
          {activeTab === 'message' && <View style={styles.tabUnderline} />}
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('notification')}>
          <Text style={[styles.tabText, activeTab === 'notification' && styles.tabTextActive]}>notification</Text>
          {activeTab === 'notification' && <View style={styles.tabUnderline} />}
        </TouchableOpacity>
      </View>

      {activeTab === 'notification' ? (
        <FlatList
          data={notifications}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <View style={styles.notificationCard}>
              <View style={styles.notificationIconWrap}>
                {item.type === 'bank' ? (
                  <Bank height={20} width={20} />
                ) : (
                  <Message height={20} width={20} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.notificationTitle} numberOfLines={1}>{item.title}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
                  <Ionicons name="time-outline" size={16} color={COLORS.grey} style={{ marginRight: 4 }} />
                  <Text style={styles.notificationTime}>{item.time}</Text>
                </View>
              </View>
            </View>
          )}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <FlatList
          data={messages}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <View style={styles.messageCard}>
              <View style={styles.avatarWrap}>
                <View style={[styles.avatar, item.online && styles.online]} />
              </View>
              <View style={{ flex: 1 }}>
                {/* Title */}
                <Text style={styles.messageTitle}>{item.name}</Text>
                {/* Online status below the title */}
                <Text style={styles.messageStatus}>{item.online ? 'Online' : 'Offline'}</Text>
                {/* Message Text */}
                <Text style={styles.messageText}>{item.message}</Text>
                {/* Full-width image */}
                {item.image && (
                  <Image
                    source={item.image}
                    style={styles.messageImage}
                    resizeMode="cover"
                  />
                )}
              </View>
              <Text style={styles.messageTime}>{item.time}</Text>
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
    paddingBottom: 80,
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
});

export default Index;
