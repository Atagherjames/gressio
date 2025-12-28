// app/(main)/advert-page.tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

// shared gutter
const PAGE_PADDING = 16;

// Dummy story data (using same placeholder for now)
const STORIES = [
  { id: '1', image: require('@/assets/images/advert.png') },
  { id: '2', image: require('@/assets/images/advertstory.png') },
  { id: '3', image: require('@/assets/images/advert.png') },
  { id: '4', image: require('@/assets/images/advertstory.png') },
];

// Sponsored cards – 2 per row, using advert image as placeholder
const SPONSORED = [
  {
    id: '1',
    title: 'Need a Graphic Designer?',
    brand: 'NPVC WORLD',
    image: require('@/assets/images/sponsoradd.png'),
  },
  {
    id: '2',
    title: 'Need a Graphic Designer?',
    brand: 'NPVC WORLD',
    image: require('@/assets/images/sponsoradvert1.png'),
  },
  {
    id: '3',
    title: 'Need a Graphic Designer?',
    brand: 'NPVC WORLD',
    image: require('@/assets/images/advertstory.png'),
  },
  {
    id: '4',
    title: 'Need a Graphic Designer?',
    brand: 'NPVC WORLD',
    image: require('@/assets/images/advertstory.png'),
  },
];

export default function Index() {
  const router = useRouter();

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <AppHeader
        title="ADVERT PAGE"
        titleColor={COLORS.white}
        right={
          <TouchableOpacity
            style={styles.headerCircle}
            activeOpacity={0.8}
            onPress={() => {
              // TODO: header right action
            }}
          />
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* View Story row */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>View Story</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.storyRow}
          >
            {STORIES.map(story => (
              <TouchableOpacity
                key={story.id}
                style={styles.storyCard}
                activeOpacity={0.8}
                onPress={() => {
                  router.push('/(advert)/details2')
                }}
              >
                <Image source={story.image} style={styles.storyImage} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* BOOST YOUR STORY button */}
        <TouchableOpacity
          style={styles.boostBtn}
          activeOpacity={0.85}
          onPress={() => {
            // TODO: boost story flow
          }}
        >
          <Text style={styles.boostBtnText}>BOOST YOUR STORY</Text>
        </TouchableOpacity>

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
        <TouchableOpacity style={styles.postAdBtn} activeOpacity={0.8}>
          <Text style={styles.postAdText}>POST AN ADS</Text>
        </TouchableOpacity>

        {/* Sponsored cards – 2 per row */}
        <View style={styles.sponsoredGrid}>
          {SPONSORED.map(item => (
            <View key={item.id} style={styles.sponsoredCard}>
              {/* Top bar: Sponsored + View Ads */}
              <View style={styles.sponsoredTopBar}>
                <Text style={styles.sponsoredTopText}>Sponsored</Text>

                <TouchableOpacity
                  style={styles.viewAdsPill}
                  activeOpacity={0.9}
                  onPress={() => {
                router.push("/(advert)/details")
                  }}
                >
                  <Text style={styles.viewAdsText}>View Ads</Text>
                </TouchableOpacity>
              </View>

              {/* Middle image */}
              <Image source={item.image} style={styles.sponsoredImage} />

              {/* Bottom bar (profile) */}
              <View style={styles.sponsoredBottomBar}>
                <View style={styles.profileRow}>
                  <Image
                    source={require('@/assets/images/courseone.jpg')}
                    style={styles.profileAvatar}
                  />
                  <View style={styles.profileTextCol}>
                    <Text style={styles.brandName}>{item.brand}</Text>
                    <Text style={styles.profileSubtitle} numberOfLines={1}>
                      Graphics Designer | Media specialist, UI/UX Designer
                    </Text>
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
  },

  section: {
    paddingTop: 10,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 8,
    fontFamily: FONTS.opensan,
  },
  storyRow: {
    paddingVertical: 6,
  },
  storyCard: {
    width: 110,
    height: 110,
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 8,
    backgroundColor: COLORS.white,
  },
  storyImage: {
    width: '100%',
    height: '100%',
  },

  boostBtn: {
    marginTop: 12,
    width: '100%',
    height: 50,
    borderRadius: 8,
    backgroundColor: '#BFC3FF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  boostBtnText: {
    color: COLORS.primary,
    fontWeight: '700',
    letterSpacing: 1,
    fontSize: 12,
    fontFamily: FONTS.opensan,
  },

  bannerWrapper: {
    marginTop: 8,
  },
  bannerCard: {
    width: '100%',
    height: 115,
    borderRadius: 10,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },

  postAdBtn: {
    marginTop: 14,
    width: '100%',
    height: 50,
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#938DA4',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  postAdText: {
    color: COLORS.white,
    fontWeight: '700',
    letterSpacing: 1,
    fontSize: 13,
    fontFamily: FONTS.opensan,
  },

  sponsoredGrid: {
    paddingTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  sponsoredCard: {
    width: '48%',
    borderRadius: 8,
    backgroundColor: 'transparent',
    overflow: 'hidden',
  },

  // Top bar row: Sponsored + View Ads
  sponsoredTopBar: {
    minHeight: 30,
    backgroundColor: '#FFDA8D',
    paddingVertical: 6,
    paddingHorizontal: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sponsoredTopText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  viewAdsPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: "#E8083E",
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
    aspectRatio: 145 / 140,
  },

  sponsoredBottomBar: {
    backgroundColor: '#FFDA8D',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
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
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  profileSubtitle: {
    fontSize: 8,
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
});
