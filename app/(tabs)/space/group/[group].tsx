// app/chat/group/[id].tsx
import ChatBubble, { ChatMessage } from '@/components/chats/ChatBubble';
import ChatDetailHeader from '@/components/chats/ChatDetailHeader';
import ChatDetailInputBar from '@/components/chats/ChatDetailInputBar';
import ShareContentModal from '@/components/chats/ShareContentModal';
import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    View,
} from 'react-native';


const mockGroupMessages: ChatMessage[] = [
  {
    id: 'gm1',
    text: 'Welcome to Study Group A! 🎓',
    time: '09:00 AM',
    fromMe: false,
    senderName: 'Group Admin',
    avatar: require('@/assets/images/chat1.png'),
    createdAt: '2025-12-21T09:00:00Z',
  },
  {
    id: 'gm2',
    text: 'Hi everyone, let’s revise cardio today.',
    time: '09:02 AM',
    fromMe: false,
    senderName: 'Ada',
    avatar: require('@/assets/images/chat2.png'),
    createdAt: '2025-12-21T09:02:00Z',
  },
  {
    id: 'gm3',
    text: 'I’m in. Share the topics so I can follow.',
    time: '09:03 AM',
    fromMe: true,
    createdAt: '2025-12-21T09:03:00Z',
  },
  {
    id: 'gm4',
    text: 'Starting with heart failure questions 💊',
    time: '09:05 AM',
    fromMe: false,
    senderName: 'Olu',
    avatar: require('@/assets/images/chat3.png'),
    createdAt: '2025-12-21T09:05:00Z',
  },
  {
    id: 'gm5',
    text: 'Perfect, I have some past questions too.',
    time: '09:06 AM',
    fromMe: false,
    senderName: 'Zainab',
    avatar: require('@/assets/images/chat4.png'),
    createdAt: '2025-12-21T09:06:00Z',
  },
];

const GroupChatScreen = () => {
  const [messages] = useState<ChatMessage[]>(mockGroupMessages);
  const [input, setInput] = useState('');

   const [shareVisible, setShareVisible] = useState(false);

     const handleShareSelect = (type: string) => {
      console.log('share type:', type);
    };

  const handleSend = () => {
    // later: push to messages with group metadata
    setInput('');
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <ChatDetailHeader
          name="Med Study Group A"
          status="5 members, 2 online"
          avatar={require('@/assets/images/chat2.png')}
          onBack={() => router.back()}
        />

        <View style={styles.sheet}>
          <FlatList
            data={messages}
            keyExtractor={item => item.id}
            renderItem={({ item }) => <ChatBubble message={item} />}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingTop: 12,
              paddingBottom: 16,
              flexGrow: 1,
            }}
            showsVerticalScrollIndicator={false}
          />
        </View>

        <ChatDetailInputBar
          value={input}
          onChangeText={setInput}
          onSend={handleSend}
            onOpenShare={() => setShareVisible(true)} 
          // you can later extend this with @mentions, attachments, etc.
        />
           <ShareContentModal
        visible={shareVisible}
        onClose={() => setShareVisible(false)}
        onSelect={handleShareSelect}
      />
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  sheet: {
    flex: 1,
    backgroundColor: '#E9ECFF',
  },
});

export default GroupChatScreen;
