import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import AppText from '@/components/ui/AppText';
import { FONTS } from '@/constants/font';
import { router } from 'expo-router';

interface CategoryCardProps {
  item: {
    id: string;
    title: string;
    subtitle: string;
    bg: string;
    icon: React.ReactNode;
    screen?: string;
  };
}

const CategoryCard = ({ item }: CategoryCardProps) => {
  return (
    <TouchableOpacity
      style={[styles.noteCard, { backgroundColor: item.bg }]}
      activeOpacity={0.9}
      onPress={() => item.screen && router.navigate(item.screen as any)}
    >
      <View style={styles.noteCardLeft}>
        <View style={styles.noteIconCircle}>{item.icon}</View>

        <View style={styles.noteTextBlock}>
          <AppText style={styles.noteTitle}>{item.title}</AppText>
          <AppText style={styles.noteSubtitle}>{item.subtitle}</AppText>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  noteCard: {
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  noteCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  noteIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  noteTextBlock: {
    flex: 1,
  },
  noteTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    fontFamily: FONTS.opensan,
  },
  noteSubtitle: {
    fontSize: 12,
    color: '#EFE9F7',
    fontFamily: FONTS.opensan,
  },
});

export default CategoryCard;
