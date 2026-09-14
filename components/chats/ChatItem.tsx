// components/chats/ChatItem.tsx
import { ChatPreview } from '@/types/screen';
export type { ChatPreview };
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { router } from 'expo-router';
import React from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import AppText from '@/components/ui/AppText';

type Props = {
  item: ChatPreview;
};

const ChatItem: React.FC<Props> = ({ item }) => {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={() => router.navigate(`/space/personal/${item.id}`)}
    >
      <View style={styles.avatarWrapper}>
        <Image source={item.avatar} style={styles.avatar} />
        {item.isOnline && <View style={styles.onlineDot} />}
      </View>

      <View style={styles.center}>
        <AppText style={styles.name}>{item.name}</AppText>
        <AppText style={styles.message} numberOfLines={1}>
          {item.lastMessage}
        </AppText>
      </View>

      <View style={styles.right}>
        <AppText style={styles.time}>{item.time}</AppText>
        {item.unreadCount ? (
          <View style={styles.badge}>
            <AppText style={styles.badgeText}>{item.unreadCount}</AppText>
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  avatarWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 10,
    position: 'relative',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 22,
  },
  onlineDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: COLORS.milky,
  },
  center: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 2,
  },
  message: {
    fontSize: 12,
    fontFamily: FONTS.opensan,
    color: COLORS.grey,
  },
  right: {
    alignItems: 'flex-end',
  },
  time: {
    fontSize: 11,
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
    marginBottom: 4,
  },
  badge: {
    minWidth: 18,
    paddingHorizontal: 6,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FF2D55',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontFamily: FONTS.opensan,
  },
});

export default ChatItem;
