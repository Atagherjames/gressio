// components/chats/ChatDetailHeader.tsx
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';

type Props = {
  name: string;
  status: string;
  avatar: any;
  onBack: () => void;
  isActive?: boolean;
};

const ChatDetailHeader: React.FC<Props> = ({
  name,
  status,
  avatar,
  onBack,
  isActive = true,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack}>
        <Ionicons name="arrow-back" size={22} color="#000E08" />
      </TouchableOpacity>

      <View style={styles.center}>
        <View style={styles.avatarWrapper}>
          <Image source={avatar} style={styles.avatar} />
          {isActive && <View style={styles.activeDot} />}
        </View>

        <View>
          <AppText style={styles.name}>{name}</AppText>
          <AppText style={styles.status}>{status}</AppText>
        </View>
      </View>

      <View style={styles.right}>
        <Ionicons
          name="call-outline"
          size={20}
          color="#000E08"
          style={{ marginRight: 12 }}
        />
        <Ionicons
          name="videocam-outline"
          size={20}
          color="#000E08"
          style={{ marginRight: 12 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.milky,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  center: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 12,
  },
  avatarWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 8,
    position: 'relative',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
  },
  activeDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: COLORS.milky,
  },
  name: {
    fontSize: 14,
    color: '#000E08',
    fontFamily: FONTS.opensan,
    fontWeight: '700',
  },
  status: {
    fontSize: 11,
    color: '#6B7280',
    fontFamily: FONTS.opensan,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default ChatDetailHeader;
