import COLORS from '@/constants/colors';
import { Image } from 'expo-image';
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, NativeScrollEvent, NativeSyntheticEvent, ScrollView, StyleSheet, View } from 'react-native';

const { width } = Dimensions.get('window');
const BANNER_WIDTH = width - 40;
const BANNER_HEIGHT = BANNER_WIDTH * (71 / 329);

const BANNERS = [
  require('@/assets/images/ban1.png'),
  require('@/assets/images/ban2.png'),
  require('@/assets/images/ban3.png'),
  require('@/assets/images/ban4.png'),
  require('@/assets/images/ban5.png'),
];

export default function WelcomeBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex = activeIndex + 1;
      if (nextIndex >= BANNERS.length) {
        nextIndex = 0;
      }
      scrollRef.current?.scrollTo({
        x: nextIndex * width,
        animated: true,
      });
      setActiveIndex(nextIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, [activeIndex]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / width);
    if (index !== activeIndex && index >= 0 && index < BANNERS.length) {
      setActiveIndex(index);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.carouselContainer}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          {BANNERS.map((banner, index) => (
            <Image
              key={index}
              source={banner}
              style={styles.bannerImage}
              contentFit="cover"
            />
          ))}
        </ScrollView>
      </View>

      {/* Pagination dots */}
      <View style={styles.pagination}>
        {BANNERS.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, activeIndex === index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    alignItems: 'center',
  },
  carouselContainer: {
    width: width,
    height: BANNER_HEIGHT,
  },
  bannerImage: {
    width: BANNER_WIDTH,
    height: BANNER_HEIGHT,
    marginHorizontal: 20,
  },
  pagination: {
    flexDirection: 'row',
    marginTop: 6,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 4,
    borderRadius: 12,
    backgroundColor: COLORS.dotColor,
  },
  activeDot: {
    width: 16,
    backgroundColor: COLORS.blue,
  },
});
