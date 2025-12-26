// app/chat/index.tsx
import { useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';

import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';

import { ChatPreview } from '@/.expo/types/screen';
import CallsHeader from '@/components/chats/CallHeader';
import { CallPreview } from '@/components/chats/CallItem';
import CallList from '@/components/chats/CallList';
import ChatList from '@/components/chats/ChatList';
import ChatSheet from '@/components/chats/ChatSheet';
import ChatStories, { ChatStory } from '@/components/chats/ChatStories';
import ChatTopTabs, { ChatTab } from '@/components/chats/ChatTopTabs';

// ---------- MOCK DATA ----------

const mockStories: ChatStory[] = [
  { id: 'me', name: 'My story', avatar: require('@/assets/images/chat4.png'), isMine: true },
  { id: 'adil', name: 'Adil', avatar: require('@/assets/images/chat2.png') },
  { id: 'marina', name: 'Marina', avatar: require('@/assets/images/chat3.png') },
  { id: 'dean', name: 'Dean', avatar: require('@/assets/images/chat5.png') },
  { id: 'max', name: 'Max', avatar: require('@/assets/images/chat6.png') },
  { id: 'sara', name: 'Sara', avatar: require('@/assets/images/chat2.png') },
];

const mockChats: ChatPreview[] = [
  {
    id: '1',
    name: 'Alex Linderson',
    lastMessage: 'How are you today?',
    time: '2 min ago',
    unreadCount: 3,
    avatar: require('@/assets/images/chat6.png'),
    isOnline: true,
  },
  {
    id: '2',
    name: '300L Mass Comm',
    lastMessage: "Don’t miss to attend the meeting.",
    time: '2 min ago',
    unreadCount: 4,
    avatar: require('@/assets/images/chat4.png'),
    isOnline: true,
  },
  {
    id: '3',
    name: 'John Ahraham',
    lastMessage: 'Hey! Can you join the meeting?',
    time: '2 min ago',
    avatar: require('@/assets/images/chat3.png'),
  },
  {
    id: '4',
    name: 'Sabila Sayma',
    lastMessage: 'Have a good day 🌸',
    time: '2 min ago',
    avatar: require('@/assets/images/chat4.png'),
  },
  {
    id: '5',
    name: 'John Borino',
    lastMessage: 'Have a good day',
    time: '2 min ago',
    avatar: require('@/assets/images/chat5.png'),
  },
];

const mockCalls: CallPreview[] = [
  {
    id: 'c1',
    name: 'Team Align',
    avatar: require('@/assets/images/chat2.png'),
    subtitle: 'Today, 09:30 AM',
    direction: 'incoming',
    status: 'accepted',
  },
  {
    id: 'c2',
    name: 'Jhon Abraham',
    avatar: require('@/assets/images/chat3.png'),
    subtitle: 'Today, 07:30 AM',
    direction: 'outgoing',
    status: 'accepted',
  },
  {
    id: 'c3',
    name: 'Sabila Sayma',
    avatar: require('@/assets/images/chat4.png'),
    subtitle: 'Yesterday, 07:36 PM',
    direction: 'incoming',
    status: 'missed',
  },
  {
    id: 'c4',
    name: 'Alex Linderson',
    avatar: require('@/assets/images/chat6.png'),
    subtitle: 'Monday, 09:30 AM',
    direction: 'outgoing',
    status: 'accepted',
  },
  {
    id: 'c5',
    name: 'John Borino',
    avatar: require('@/assets/images/chat5.png'),
    subtitle: '03/07/22, 07:30 AM',
    direction: 'incoming',
    status: 'accepted',
  },
];

// ---------- SCREEN ----------

const Index = () => {
  const { tab } = useLocalSearchParams<{ tab?: ChatTab }>();

  const initialTab: ChatTab = useMemo(
    () => (tab === 'calls' ? 'calls' : 'message'),
    [tab]
  );

  const [activeTab, setActiveTab] = useState<ChatTab>(initialTab);

  const handleOpenChat = (id: string) => {
    // router.push(`/chat/${id}`);
  };

  const handleOpenCall = (id: string) => {
    // navigate to call details or start call
  };

  return (
    <ScreenWrapper bg={COLORS.primary}>
      <ChatTopTabs activeTab={activeTab} onChangeTab={setActiveTab} />

      {activeTab === 'message' && <ChatStories stories={mockStories} />}
      {activeTab === 'calls' && <CallsHeader />}

      <ChatSheet>
        {activeTab === 'message' && (
          <ChatList data={mockChats} onOpenChat={handleOpenChat} />
        )}

        {activeTab === 'calls' && (
          <CallList data={mockCalls} onOpenCall={handleOpenCall} />
        )}

        {/* contacts/settings content can be added later */}
      </ChatSheet>
    </ScreenWrapper>
  );
};

export default Index;
