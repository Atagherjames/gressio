import { router } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function StudyAIBanner() {
  return (
    <TouchableOpacity 
      style={styles.container} 
      activeOpacity={0.8}
      onPress={() => router.push('/(tabs)/studyai')}
    >
      <Image 
        source={require('@/assets/images/study_AI.png')} 
        style={styles.bannerImage}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 40,
  },
  bannerImage: {
    width: '100%',
    height: 100, // Adjusted height slightly to better fit the banner content if needed
    borderRadius: 12,
  },
});
