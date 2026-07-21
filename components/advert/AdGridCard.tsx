import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { AdCampaign } from '@/types/advert';

interface AdGridCardProps {
  ad: AdCampaign;
  onPress: () => void;
}

export default function AdGridCard({ ad, onPress }: AdGridCardProps) {
  const imageSource = ad.thumbnailUrl || ad.mediaUrl;
  const source = imageSource?.startsWith('http')
    ? { uri: imageSource }
    : require('@/assets/images/sponsoradd.png');

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.9} onPress={onPress}>
      <View style={styles.headerRow}>
        <AppText style={styles.sponsoredBadge}>Sponsored</AppText>
        <View style={styles.viewAdsBadge}>
          <AppText style={styles.viewAdsText}>View Ads</AppText>
        </View>
      </View>

      <Image source={source} style={styles.image} resizeMode="cover" />

      <View style={styles.footer}>
        <AppText style={styles.title} numberOfLines={1}>
          {ad.title}
        </AppText>
        <AppText style={styles.advertiser} numberOfLines={1}>
          {ad.advertiserName}
        </AppText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 4,
  },
  sponsoredBadge: {
    fontSize: 10,
    color: COLORS.grey,
    fontWeight: '700',
  },
  viewAdsBadge: {
    backgroundColor: COLORS.red,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  viewAdsText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: '700',
  },
  image: {
    width: '100%',
    height: 140,
    backgroundColor: COLORS.milky,
  },
  footer: {
    padding: 10,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  advertiser: {
    fontSize: 11,
    color: COLORS.grey,
    marginTop: 2,
  },
});
