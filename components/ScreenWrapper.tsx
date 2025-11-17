import COLORS from '@/constants/colors';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenWrapperProps } from '../.expo/types/screen';

export default function ScreenWrapper({
  children,
  statusBarStyle = 'light',
  statusBarBg,
  bg,
  style,
}: ScreenWrapperProps) {
  
  const statusBarBackground = statusBarBg || COLORS.primary;

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: statusBarBackground },
        style
      ]}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <StatusBar
        style={statusBarStyle}
        backgroundColor={statusBarBackground} 
        translucent={false}
      />
      <View style={{ flex: 1, backgroundColor: bg || COLORS.background }}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
