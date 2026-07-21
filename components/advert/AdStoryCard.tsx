import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import COLORS from '@/constants/colors';
import { AdCampaign } from '@/types/advert';

interface AdStoryCardProps {
  story: AdCampaign;
  onPress: () => void;
}

export default function AdStoryCard({ story, onPress }: AdStoryCardProps) {
  const imageSource = story.thumbnailUrl || story.mediaUrl;
  // Fallback placeholder image or network image
  const source = imageSource?.startsWith('http')
    ? { uri: imageSource }
    : require('@/assets/images/advertstory.png'); // use a vertical placeholder if available, or just advert.png

  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.8} onPress={onPress}>
      <Image source={source} style={styles.storyImage} resizeMode="cover" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 14,
    width: 90,
    height: 130,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  storyImage: {
    width: '100%',
    height: '100%',
  },
});
