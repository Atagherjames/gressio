import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import React from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';

export default function AppText({ style, children, ...props }: TextProps) {
  return (
    <Text style={[styles.base, style]} {...props}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    fontFamily: FONTS.opensan,
    color: COLORS.black,
  },
});
