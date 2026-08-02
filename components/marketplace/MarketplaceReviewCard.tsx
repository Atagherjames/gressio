import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface MarketplaceReviewCardProps {
  review: any;
}

export default function MarketplaceReviewCard({ review }: MarketplaceReviewCardProps) {
  return (
    <View style={styles.reviewCard}>
      {review.image && (
        <Image
          source={{ uri: review.image }}
          style={styles.reviewImg}
          contentFit="cover"
        />
      )}
      <View style={styles.reviewBodyRow}>
        {review.user?.profileImage ? (
          <Image source={{ uri: review.user.profileImage }} style={styles.avatar} />
        ) : (
          <Ionicons name="person-circle" size={24} color={COLORS.grey} style={{ marginRight: 8 }} />
        )}
        <View style={styles.reviewContent}>
          <View style={styles.reviewUserRow}>
            <AppText style={styles.reviewName}>
              {review.user?.firstName ? `${review.user.firstName} ${review.user.lastName || ''}` : review.user?.username || 'Unknown User'}
            </AppText>
            <AppText style={styles.reviewDate}>
              {review.createdAt ? new Date(review.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'recently'}
            </AppText>
          </View>
          <AppText style={styles.reviewText}>{review.comment || 'I love this product/class.'}</AppText>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Ionicons
                key={star}
                name="star"
                size={12}
                color={star <= review.rating ? '#FBBF24' : COLORS.grey}
              />
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  reviewCard: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.grey,
    borderStyle: 'dashed',
    marginBottom: 15,
    gap: 12,
  },
  reviewImg: { width: 90, height: 90, borderRadius: 6, backgroundColor: COLORS.milky },
  reviewBodyRow: { flex: 1, flexDirection: 'row' },
  reviewContent: { flex: 1, justifyContent: 'center' },
  reviewUserRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  avatar: { width: 24, height: 24, borderRadius: 12, marginRight: 8, backgroundColor: COLORS.milky },
  reviewName: { fontWeight: 'bold', fontSize: 16, color: COLORS.black, flex: 1, marginRight: 5 },
  reviewDate: { fontSize: 12, color: COLORS.grey, fontWeight: '500' },
  reviewText: { fontSize: 15, color: COLORS.black, marginBottom: 8 },
  starsRow: { flexDirection: 'row', gap: 2 },
});
