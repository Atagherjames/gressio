import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { HorizontalCourseCardProps } from '@/types/course';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity, View, Image } from 'react-native';

export default function HorizontalCourseCard({
  title,
  author,
  price,
  duration,
  thumbnailUrl,
  onPress
}: HorizontalCourseCardProps) {
  return (
    <TouchableOpacity style={styles.cardContainer} onPress={onPress}>
      {/* Thumbnail Placeholder */}
      <View style={styles.thumbnail}>
        {thumbnailUrl && (
          <Image
            source={{ uri: thumbnailUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        )}
      </View>

      {/* Info Container */}
      <View style={styles.infoContainer}>
        <AppText style={styles.titleText}>{title}</AppText>

        <View style={styles.authorRow}>
          <Ionicons name="person" size={14} color={COLORS.greyMedium} />
          <AppText style={styles.authorText}>{author}</AppText>
        </View>

        <View style={styles.priceRow}>
          <AppText style={styles.priceText}>{price}</AppText>
          <View style={styles.durationPill}>
            <AppText style={styles.durationText}>{duration}</AppText>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: COLORS.greyLight,
    marginRight: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  titleText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 6,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  authorText: {
    fontSize: 14,
    color: COLORS.greyMedium,
    marginLeft: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.blue,
  },
  durationPill: {
    backgroundColor: COLORS.orange + '1A',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 12, // Space between price and duration
  },
  durationText: {
    fontSize: 12,
    color: COLORS.orange,
    fontWeight: '600',
  },
});
