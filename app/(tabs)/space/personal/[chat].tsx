// app/chat/[id].tsx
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

const mockMessages: ChatMessage[] = [
  {
    id: 'm1',
    text: 'Hello! Jhon abraham',
    time: '09:25 AM',
    fromMe: true,
    createdAt: '2025-12-21T09:25:00Z',
  },
  {
    id: 'm2',
    text: 'Hello ! Nazrul How are you?',
    time: '09:25 AM',
    fromMe: false,
    senderName: 'Jhon Abraham',
    avatar: require('@/assets/images/chat3.png'),
    createdAt: '2025-12-21T09:25:00Z',
  },
  {
    id: 'm3',
    text: 'You did your job well!!',
    time: '09:25 AM',
    fromMe: true,
    createdAt: '2025-12-21T09:25:00Z',
  },
  {
    id: 'm4',
    text: 'Have a great working week!!',
    time: '09:26 AM',
    fromMe: false,
    senderName: 'Jhon Abraham',
    avatar: require('@/assets/images/chat3.png'),
    createdAt: '2025-12-21T09:25:00Z',
  },
  {
    id: 'm5',
    text: 'Hope you like it',
    time: '09:26 AM',
    fromMe: false,
    senderName: 'Jhon Abraham',
    avatar: require('@/assets/images/chat3.png'),
    createdAt: '2025-12-21T09:25:00Z',
  },
];

const Index = () => {
  const [messages] = useState<ChatMessage[]>(mockMessages);
  const [input, setInput] = useState('');
 const [shareVisible, setShareVisible] = useState(false);
   const handleShareSelect = (type: string) => {
    // TODO: open camera, document picker, etc. based on `type`
    console.log('share type:', type);
  };

  const handleSend = () => {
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
          name="Jhon Abraham"
          status="Active now"
          avatar={require('@/assets/images/chat3.png')}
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
              flexGrow: 1, // 👈 allows list area to shrink when keyboard appears
            }}
            showsVerticalScrollIndicator={false}
          />
        </View>

        <ChatDetailInputBar
          value={input}
          onChangeText={setInput}
          onSend={handleSend}
              onOpenShare={() => setShareVisible(true)} 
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

export default Index;
