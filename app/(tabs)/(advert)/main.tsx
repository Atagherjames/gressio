// app/(main)/advert-page.tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useRouter } from 'expo-router';
import React, { useEffect, useState, useCallback } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  RefreshControl,
} from 'react-native';
import AppText from '@/components/ui/AppText';
import { getFeedAdsRequest, createAdRequest } from '@/api/routes/ads';
import { AdCampaign, CreateAdPayload } from '@/types/advert';

import AdStoryCard from '@/components/advert/AdStoryCard';
import Spinner from 'react-native-loading-spinner-overlay';
import * as Burnt from '@/utils/toast';
import { useAuthStore } from '@/store/auth';

const PAGE_PADDING = 16;

export default function Index() {
  const router = useRouter();
  const [stories, setStories] = useState<AdCampaign[]>([]);
  const [gridAds, setGridAds] = useState<AdCampaign[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const [loading, setLoading] = useState(true);
  const { user } = useAuthStore();

  const fetchAds = useCallback(async () => {
    try {
      const data = await getFeedAdsRequest();
      if (Array.isArray(data)) {
        setStories(data.filter((ad) => ad.placement === 'STORY_24H'));
        setGridAds(data.filter((ad) => ad.placement === 'SPONSORED_GRID'));
      }
    } catch (err) {
      console.log('Error fetching ads:', err);
      Burnt.toast({
        title: 'Error',
        message: 'Could not fetch advertisements',
        preset: 'error',
      });
      setStories([]);
      setGridAds([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAds();
  }, [fetchAds]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchAds();
    setRefreshing(false);
  };

  const handleCreateAd = async (payload: CreateAdPayload) => {
    setLoading(true);
    try {
      await createAdRequest(payload);
      Burnt.toast({
        title: 'Success',
        message: 'Your ad was successfully posted!',
        preset: 'done',
      });
      await fetchAds();
    } catch (err) {
      console.error('Error creating ad:', err);
      Burnt.toast({
        title: 'Error',
        message: 'Failed to post advertisement',
        preset: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <Spinner visible={loading && !refreshing} color={COLORS.primary} />
      <AppHeader
        title="ADVERT PAGE"
        titleColor={COLORS.white}
        right={
          <TouchableOpacity
            style={styles.headerCircle}
            activeOpacity={0.8}
            onPress={() => router.navigate('/(tabs)/(advert)/create')}
          >
            {user?.profileImage ? (
              <Image source={{ uri: user.profileImage }} style={styles.headerProfileImg} />
            ) : null}
          </TouchableOpacity>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
        }
      >
        {/* View Story row & Boost button (only show if there are stories) */}
        {stories.length > 0 && (
          <>
            <View style={styles.section}>
              <AppText style={styles.sectionTitle}>View Story</AppText>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.storyRow}
              >
                {stories.map((story) => (
                  <AdStoryCard
                    key={story.id}
                    story={story}
                    onPress={() => {
                      router.navigate({
                        pathname: '/(tabs)/(advert)/details',
                        params: { id: story.id, advertiser: story.advertiserName },
                      });
                    }}
                  />
                ))}
              </ScrollView>
            </View>

            <TouchableOpacity
              style={styles.boostBtn}
              activeOpacity={0.85}
              onPress={() => router.navigate('/(tabs)/(advert)/create')}
            >
              <AppText style={styles.boostBtnText}>BOOST YOUR STORY</AppText>
            </TouchableOpacity>
          </>
        )}

        {/* Banner */}
        <View style={styles.bannerWrapper}>
          <View style={styles.bannerCard}>
            <Image
              source={require('@/assets/images/advertbanner.png')}
              style={styles.bannerImage}
              resizeMode="cover"
            />
          </View>
        </View>

        {/* POST AN ADS button */}
        <TouchableOpacity
          style={styles.postAdBtn}
          activeOpacity={0.8}
          onPress={() => router.navigate('/(tabs)/(advert)/create')}
        >
          <AppText style={styles.postAdText}>POST AN ADS</AppText>
        </TouchableOpacity>

        {/* Sponsored cards – 2 per row */}
        <View style={styles.sponsoredGrid}>
          {gridAds.map((item) => (
            <View key={item.id} style={styles.sponsoredCard}>
              <View style={styles.sponsoredTopBar}>
                <AppText style={styles.sponsoredTopText}>Sponsored</AppText>
                <TouchableOpacity
                  style={styles.viewAdsPill}
                  activeOpacity={0.9}
                  onPress={() => {
                    router.navigate({
                      pathname: '/(tabs)/(advert)/details',
                      params: { id: item.id, advertiser: item.advertiserName },
                    });
                  }}
                >
                  <AppText style={styles.viewAdsText}>View Ads</AppText>
                </TouchableOpacity>
              </View>
              <Image
                source={
                  item.mediaUrl?.startsWith('http')
                    ? { uri: item.mediaUrl }
                    : require('@/assets/images/sponsoradd.png')
                }
                style={styles.sponsoredImage}
              />
              <View style={styles.sponsoredBottomBar}>
                <View style={styles.profileRow}>
                  <Image
                    source={require('@/assets/images/courseone.jpg')}
                    style={styles.profileAvatar}
                  />
                  <View style={styles.profileTextCol}>
                    <AppText style={styles.brandName}>{item.advertiserName}</AppText>
                    <AppText style={styles.profileSubtitle} numberOfLines={1}>
                      {item.title} ({item.durationHours}h)
                    </AppText>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Spacer for bottom tab */}
        <View style={{ height: 90 }} />
      </ScrollView>


    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 52,
    paddingBottom: 16,
    paddingHorizontal: PAGE_PADDING,
  },
  headerCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
  },
  headerProfileImg: {
    width: '100%',
    height: '100%',
  },
  section: {
    paddingTop: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2F2F42',
    marginBottom: 8,
    fontFamily: FONTS.opensan,
  },
  storyRow: {
    paddingVertical: 6,
  },
  boostBtn: {
    marginTop: 12,
    width: '100%',
    height: 48,
    borderRadius: 8,
    backgroundColor: '#B2B6FC',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  boostBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    letterSpacing: 1,
    fontSize: 14,
    fontFamily: FONTS.opensan,
  },
  bannerWrapper: {
    marginTop: 16,
  },
  bannerCard: {
    width: '100%',
    height: 140,
    borderRadius: 12,
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  postAdBtn: {
    marginTop: 16,
    width: '100%',
    height: 48,
    borderRadius: 8,
    backgroundColor: '#8F8A9F',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  postAdText: {
    color: COLORS.white,
    fontWeight: '700',
    letterSpacing: 1,
    fontSize: 14,
    fontFamily: FONTS.opensan,
  },
  sponsoredGrid: {
    paddingTop: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  sponsoredCard: {
    width: '48%',
    borderRadius: 12,
    backgroundColor: '#FFDA8D',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  sponsoredTopBar: {
    minHeight: 30,
    backgroundColor: '#FFDA8D',
    paddingVertical: 8,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sponsoredTopText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#000',
    fontFamily: FONTS.opensan,
  },
  viewAdsPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: '#E8083E',
  },
  viewAdsText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.white,
    fontFamily: FONTS.opensan,
  },
  sponsoredImage: {
    width: '100%',
    height: undefined,
    aspectRatio: 1,
  },
  sponsoredBottomBar: {
    backgroundColor: '#FFDA8D',
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 6,
  },
  profileTextCol: {
    flex: 1,
  },
  brandName: {
    fontSize: 11,
    fontWeight: '700',
    color: '#000',
    fontFamily: FONTS.opensan,
    marginBottom: 2,
  },
  profileSubtitle: {
    fontSize: 9,
    color: '#333',
    fontFamily: FONTS.opensan,
  },
});
