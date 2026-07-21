import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import React from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';

/**
 * AppText
 * Base text component that applies the OpenSans font family app-wide.
 * Drop-in replacement for <Text> — accepts all standard TextProps.
 */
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
