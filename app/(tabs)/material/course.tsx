import DarkCardGrid from '@/components/DarkGridCard';
import ScreenWrapper from '@/components/ScreenWrapper';
import StatsRow from '@/components/StatsRow';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import HeroGradient from '@/components/ui/HeroGradient';
import VideoPlayerCard from '@/components/VideoPlayerCard';
import COLORS from '@/constants/colors';
import { COURSE_VIDEOS } from '@/constants/mockData';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'expo-router';
import React, { useState, useCallback } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Defs, Rect } from 'react-native-svg';

const TAB_BAR_HEIGHT = 90;

const Index = () => {
  const { user } = useAuthStore();

  const router = useRouter();

  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);

  const handleActivate = useCallback((id: number) => {
    router.push({
      pathname: '/(tabs)/material/details/[id]',
      params: { id: String(id) },
    });
  }, [router]);

  const stats = {
    unfinishedPercent: 59,
    finishedPercent: 70,
    schoolRankPercent: 56
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="STUDY"
        isGradient
        right={
          <View style={styles.avatarContainer}>
            <Image
              source={user?.profileImage ? { uri: user.profileImage } : require('@/assets/images/Avatar.png')}
              style={styles.avatar}
            />
          </View>
        }
      />
      <ScrollView
        style={{ backgroundColor: COLORS.milky }}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Hero Banner Area */}
        <View style={styles.heroContainer}>
          <View style={StyleSheet.absoluteFill}>
            <Svg width="100%" height="100%" preserveAspectRatio="none">
              <Defs>
                <HeroGradient id="heroGrad" />
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" fill="url(#heroGrad)" />
            </Svg>
          </View>
          <View style={styles.heroContent}>
            <AppText style={styles.heroTitle}>Welcome to university</AppText>
            <AppText style={styles.heroTitle}>your journey start here</AppText>
            <AppText style={styles.heroSubtitle}>explore. learn. belong</AppText>
          </View>
        </View>

        {/* Stats Row */}
        <View style={{ marginTop: 20 }}>
          <StatsRow
            unfinishedPercent={stats?.unfinishedPercent}
            finishedPercent={stats?.finishedPercent}
            schoolRankPercent={stats?.schoolRankPercent}
          />
        </View>

        {/* Button Grid */}
        <DarkCardGrid />

        {/* For You Section (Video) */}
        <View style={styles.allCoursesRow}>
          <AppText style={styles.allCoursesTitle}>For you</AppText>
          <TouchableOpacity style={styles.seeAllBtnContainer}>
            <AppText style={styles.seeAllBtnText}>See all</AppText>
          </TouchableOpacity>
        </View>
        <FlatList
          data={COURSE_VIDEOS}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 14 }}
          style={styles.videoScrollSection}
          renderItem={({ item }) => (
            <VideoPlayerCard
              item={item}
              isActive={activeVideoId === item.id}
              onActivate={() => handleActivate(item.id)}
            />
          )}
        />
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  heroContainer: {
    width: '100%',
    paddingTop: 80,
    paddingBottom: 40,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
  },
  heroContent: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  heroTitle: {
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold',
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#fff',
    fontStyle: 'italic',
    marginTop: 4,
  },
  customSearchStyle: {
    borderRadius: 30,
    borderWidth: 2,
    borderColor: COLORS.primary,
    elevation: 1,
    paddingLeft: 20,
    backgroundColor: '#fff',
  },
  allCoursesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 14,
    marginTop: 18,
    alignItems: 'center',
  },
  allCoursesTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#222',
  },
  seeAllBtnContainer: {
    backgroundColor: COLORS.red,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seeAllBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  videoScrollSection: {
    marginTop: 16,
  }
});

export default Index;
