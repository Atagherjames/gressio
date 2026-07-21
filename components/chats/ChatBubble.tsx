// components/chats/ChatBubble.tsx
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import AppText from '@/components/ui/AppText';

export type ChatMessage = {
  id: string;
  text: string;
  time: string;
  fromMe: boolean;
  senderName?: string;
  avatar?: any;
  createdAt: string;
};

type Props = { message: ChatMessage };

const ChatBubble: React.FC<Props> = ({ message }) => {
  const isMe = message.fromMe;
  const bubbleStyle = isMe ? styles.bubbleMe : styles.bubbleOther;
  const textStyle = isMe ? styles.textMe : styles.textOther;

  if (isMe) {
    return (
      <View style={styles.rowMe}>
        <View style={bubbleStyle}>
          <AppText style={textStyle}>{message.text}</AppText>
        </View>
        <AppText style={styles.time}>{message.time}</AppText>
      </View>
    );
  }

  return (
    <View style={styles.rowOther}>
      {message.avatar ? (
        <Image source={message.avatar} style={styles.avatar} />
      ) : (
        <View style={styles.iconWrapper}>
          <Ionicons
            name="person-circle-outline"
            size={28}
            color={COLORS.primary}
          />
        </View>
      )}

      <View style={styles.leftColumn}>
        {message.senderName && (
          <AppText style={styles.senderName}>{message.senderName}</AppText>
        )}

        <View style={bubbleStyle}>
          <AppText style={textStyle}>{message.text}</AppText>
        </View>
        <AppText style={styles.time}>{message.time}</AppText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // left messages
  rowOther: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    maxWidth: '80%',
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 6,
  },
  iconWrapper: {
    marginRight: 6,
  },
  leftColumn: {
    flexShrink: 1,
  },

  // right messages
  rowMe: {
    marginBottom: 10,
    maxWidth: '80%',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },

  // bubbles
  bubbleOther: {
    backgroundColor: 'rgba(191, 195, 255, 1)', // other person bg
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    // pointer at TOP LEFT -> make that corner sharper
    borderTopLeftRadius: 2,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  bubbleMe: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    // pointer at TOP RIGHT
    borderTopRightRadius: 2,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  textOther: {
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
    fontSize: 13,
  },
  textMe: {
    color: '#FFFFFF',
    fontFamily: FONTS.opensan,
    fontSize: 13,
  },
  senderName: {
    fontSize: 12,
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
    marginBottom: 2,
  },
  time: {
    fontSize: 10,
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
});

export default ChatBubble;
