import { View, Text } from 'react-native';
import React from 'react';
import ScreenWrapper from '@/components/ScreenWrapper';

export default function ProfileScreen() {
  return (
    <ScreenWrapper>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: 'black' }}>Profile Screen</Text>
      </View>
    </ScreenWrapper>
  );
}
