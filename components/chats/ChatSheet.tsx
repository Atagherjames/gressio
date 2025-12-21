// components/chat/ChatSheet.tsx
import COLORS from '@/constants/colors';
import React from 'react';
import { StyleSheet, View } from 'react-native';

type Props = { children: React.ReactNode };

const ChatSheet: React.FC<Props> = ({ children }) => (
  <View style={styles.sheet}>
    <View style={styles.handle} />
    {children}
  </View>
);

const styles = StyleSheet.create({
  sheet: {
    flexGrow: 1,
    backgroundColor: COLORS.milky,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 16,
    paddingTop: 8,
    marginTop: 12,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#E0E0F2',
    marginBottom: 8,
  },
});

export default ChatSheet;
