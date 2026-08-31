import ComingSoonModal from '@/components/ComingSoonModal';
import React, { useState } from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function StudyAIBanner() {
  const [comingSoonVisible, setComingSoonVisible] = useState(false);

  return (
    <>
      <TouchableOpacity 
        style={styles.container} 
        activeOpacity={0.8}
        onPress={() => setComingSoonVisible(true)}
      >
        <Image 
          source={require('@/assets/images/study_AI.png')} 
          style={styles.bannerImage}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <ComingSoonModal
        visible={comingSoonVisible}
        onClose={() => setComingSoonVisible(false)}
        title="Study AI"
      />
    </>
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
