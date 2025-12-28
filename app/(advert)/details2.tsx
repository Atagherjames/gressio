// app/(main)/advert-detail.tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    Gesture,
    GestureDetector,
} from 'react-native-gesture-handler';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from 'react-native-reanimated';

import CaretUp from "@/assets/images/icons/caretup.svg";

const PAGE_PADDING = 16;

export default function Index() {
  const router = useRouter();

  // Bounce animation for idle state
  const bounceY = useSharedValue(0);
  // Drag offset when user swipes
  const dragY = useSharedValue(0);

  useEffect(() => {
    bounceY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 500, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration: 500, easing: Easing.in(Easing.quad) })
      ),
      -1,
      true
    );
  }, [bounceY]);

  const swipeGesture = Gesture.Pan()
    .onChange(event => {
      // only allow upward drag (negative)
      if (event.changeY < 0) {
        dragY.value += event.changeY;
        if (dragY.value < -40) dragY.value = -40;
      }
    })
    .onEnd(() => {
      // spring back to 0 and let bounce continue
      dragY.value = withTiming(0, { duration: 250, easing: Easing.out(Easing.quad) });
    });

  const swipeAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: bounceY.value + dragY.value },
    ],
  }));

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <AppHeader
        title="ADVERT PAGE"
        titleColor={COLORS.white}
        right={<View style={styles.headerCircle} />}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Sponsor top strip */}
        <View style={styles.innerPadding}>
          <View style={styles.sponsorStrip}>
            <View style={styles.sponsorLeft}>
              <Image
                source={require('@/assets/images/profile.png')}
                style={styles.sponsorAvatar}
              />
              <View style={styles.sponsorTextCol}>
                <Text style={styles.sponsorName}>JOHNSON SARAH</Text>
                <Text style={styles.sponsorSub}>Sponsored</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.viewAdsPill}
              activeOpacity={0.9}
              onPress={() => {
                // TODO: navigate to all ads from this sponsor
              }}
            >
              <Text style={styles.viewAdsText}>View Ads</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Main advert image/card centered */}
        <View style={styles.mainAdCard}>
          <Image
            source={require('@/assets/images/sponsoradvert1.png')}
            style={styles.mainAdImage}
            resizeMode="cover"
          />
        </View>

        {/* Learn more + subtitle under it */}
        <View style={[styles.innerPadding, styles.learnMoreBlock]}>
          <TouchableOpacity
            style={styles.learnMoreBtn}
            activeOpacity={0.9}
            onPress={() => {
              // TODO: open external link or detail
            }}
          >
            <Text style={styles.learnMoreText}>LEARN MORE</Text>
          </TouchableOpacity>

          <Text style={styles.learnMoreSub}>
            MESSAGE ADVERTISER TO LEARN MORE
          </Text>
        </View>

        {/* Swipe up hint with gesture & animation */}
        <GestureDetector gesture={swipeGesture}>
          <Animated.View style={[styles.swipeUpBlock, swipeAnimatedStyle]}>
            <CaretUp />
            <Text style={styles.swipeUpHint}>SWIPE UP</Text>
            <Text style={styles.swipeUpSub}>TO MESSAGE ADVERTISER</Text>
          </Animated.View>
        </GestureDetector>

        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 52,
    paddingBottom: 16,
  },
  innerPadding: {
    paddingHorizontal: PAGE_PADDING,
  },

  headerCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.white,
  },

  // Sponsor strip
  sponsorStrip: {
    marginTop: 12,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sponsorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sponsorAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  sponsorTextCol: {
    justifyContent: 'center',
  },
  sponsorName: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  sponsorSub: {
    fontSize: 9,
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  viewAdsPill: {
    paddingHorizontal: 6,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#E8083E',
  },
  viewAdsText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.white,
    fontFamily: FONTS.opensan,
  },

  // Main advert centered
  mainAdCard: {
    marginTop: 16,
    alignSelf: 'center',
    width: 330,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
  },
  mainAdImage: {
    width: '100%',
    height: 360,
  },

  // Learn more + subtitle
  learnMoreBlock: {
    marginTop: 18,
  },
  learnMoreBtn: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 4,
    backgroundColor: '#E8083E',
    alignSelf: 'flex-start',
  },
  learnMoreText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.white,
    fontFamily: FONTS.opensan,
  },
  learnMoreSub: {
    marginTop: 6,
    fontSize: 10,
    color: COLORS.white,
    fontFamily: FONTS.opensan,
  },

  // Swipe up section at bottom-center
  swipeUpBlock: {
    marginTop: 32,
    alignItems: 'center',
  },
  swipeUpHint: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.white,
    marginTop: 6,
    fontFamily: FONTS.opensan,
  },
  swipeUpSub: {
    fontSize: 11,
    color: COLORS.white,
    marginTop: 4,
    fontFamily: FONTS.opensan,
  },
});
