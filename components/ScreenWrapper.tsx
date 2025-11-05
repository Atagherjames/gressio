// /components/ScreenWrapper.tsx
import COLORS from '@/constants/colors';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { ScreenWrapperProps } from '../.expo/types/screen';

export default function ScreenWrapper({
  children,
  statusBarStyle = 'light',
  statusBarBg = COLORS.primary,
  bg,
  style,
}: ScreenWrapperProps) {
  return (
    <SafeAreaView style={[styles.container, style, bg && {backgroundColor: bg}]}>
      <StatusBar style={statusBarStyle} backgroundColor={statusBarBg} />
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  }
});
