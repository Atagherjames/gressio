import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from './AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';

interface SimpleBoxProps {
  text: string;
}

export default function SimpleBox({ text }: SimpleBoxProps) {
  return (
    <View style={styles.simpleBox}>
      <AppText style={styles.simpleBoxText}>{text}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  simpleBox: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  simpleBoxText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
    textTransform: 'uppercase',
  },
});
