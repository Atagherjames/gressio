import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';

interface NormalPillProps {
  text: string;
  isOpt?: boolean;
}

export default function NormalPill({ text, isOpt }: NormalPillProps) {
  return (
    <View style={styles.normalPill}>
      <View style={styles.normalPillLeft}>
        <Ionicons name="grid-outline" size={20} color={COLORS.black} style={styles.normalPillIconLeft} />
        <AppText style={[styles.normalPillText, isOpt && { fontWeight: '700' }]}>{text}</AppText>
      </View>
      <Ionicons name="menu-outline" size={24} color={COLORS.black} />
    </View>
  );
}

const styles = StyleSheet.create({
  normalPill: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  normalPillLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  normalPillIconLeft: {
    marginRight: 12,
  },
  normalPillText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.black,
    fontFamily: FONTS.opensan,
  },
});
