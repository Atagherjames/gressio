// components/chats/CallsHeader.tsx
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';

const CallsHeader = () => {
  const router = useRouter();

  const handleOpenSearch = () => {
    router.navigate('/space/search'); 
  };

 const handleOpenMeeting = () => {
    // router.navigate('/space/meeting'); 
        router.navigate('/space/incoming'); 
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconButton} onPress={handleOpenSearch}>
        <Ionicons name="search" size={20} color="white" />
      </TouchableOpacity>

      <AppText style={styles.title}>Calls</AppText>

      <TouchableOpacity style={styles.iconButton} onPress={handleOpenMeeting}>
        <Ionicons name="call-outline" size={20} color="white" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.primary,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 999,
    backgroundColor: 'rgba(0, 14, 8, 1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
});

export default CallsHeader;
