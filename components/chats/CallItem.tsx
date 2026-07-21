// components/chats/CallItem.tsx
import Missed from '@/assets/images/icons/missed.svg';
import Outgoing from '@/assets/images/icons/outgoing.svg';
import Received from '@/assets/images/icons/received.svg';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import AppText from '@/components/ui/AppText';

export type CallDirection = 'incoming' | 'outgoing';
export type CallStatus = 'missed' | 'accepted';

export type CallPreview = {
  id: string;
  name: string;
  avatar: any;
  subtitle: string;
  direction: CallDirection;
  status: CallStatus;
};

type Props = { item: CallPreview };

const CallItem: React.FC<Props> = ({ item }) => {
  const isMissed = item.status === 'missed';

  // only the direction icon now uses SVG
  const DirectionIcon =
    item.direction === 'incoming'
      ? isMissed
        ? Missed
        : Received
      : Outgoing;

  const directionColor = isMissed ? COLORS.red : COLORS.primary;

  return (
    <View style={styles.row}>
      <Image source={item.avatar} style={styles.avatar} />

      <View style={styles.center}>
        <AppText style={styles.name}>{item.name}</AppText>

        <View style={styles.subtitleRow}>
          <DirectionIcon
            width={14}
            height={14}
            // if your SVG supports dynamic color:
            // fill={directionColor}
            style={{ marginRight: 4 }}
          />
          <AppText
            style={[styles.subtitle, isMissed && styles.subtitleMissed]}
            numberOfLines={1}
          >
            {item.subtitle}
          </AppText>
        </View>
      </View>

      <View style={styles.right}>
        <View style={styles.rightIconsRow}>
          <Ionicons
            name="call-outline"
            size={18}
            color={directionColor}
            style={{ marginRight: 8 }}
          />
          <Ionicons
            name="videocam-outline"
            size={18}
            color={COLORS.grey}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 10,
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
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subtitle: {
    fontSize: 12,
    fontFamily: FONTS.opensan,
    color: COLORS.grey,
  },
  subtitleMissed: {
    color: '#EF4444',
  },
  right: {
    alignItems: 'flex-end',
  },
  rightIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default CallItem;
