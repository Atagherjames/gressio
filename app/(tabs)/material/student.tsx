import CourseVideoList from '@/components/CourseVideoList';
import DarkCardGrid from '@/components/DarkGridCard';
import ScreenWrapper from '@/components/ScreenWrapper';
import StatsRow from '@/components/StatsRow';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Avatar from '@/components/ui/Avatar';
import HeroGradient from '@/components/ui/HeroGradient';
import COLORS from '@/constants/colors';
import { useGetCourses } from '@/hooks/useCourses';
import { useGetStudentStats } from '@/hooks/useUserStats';
import { useAuthStore } from '@/store/auth';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, BackHandler, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Defs, Rect } from 'react-native-svg';
const TAB_BAR_HEIGHT = 90;

const Index = () => {
  const { user } = useAuthStore();
  const { data: courses, isLoading: coursesLoading } = useGetCourses('STUDENT', undefined, 1, 5);
  const { data: realStats, isLoading: statsLoading } = useGetStudentStats();
  const router = useRouter();

  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        router.navigate('/(tabs)');
        return true;
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [router])
  );

  const handleActivate = useCallback((id: number) => {
    router.navigate({
      pathname: '/(tabs)/material/details/[id]',
      params: { id: String(id), from: '/(tabs)/material/student' },
    });
  }, [router]);

  return (
    <ScreenWrapper bg={COLORS.milky}>
      {(coursesLoading || statsLoading) && (
        <View style={{ position: 'absolute', top: 120, left: 0, right: 0, zIndex: 10, alignItems: 'center' }}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      )}
      <AppHeader
        title="STUDY"
        isGradient
        showBack={false}
        right={
          <View style={styles.avatarContainer}>
            <Avatar uri={user?.profileImage} size={32} />
          </View>
        }
      />

      <ScrollView
        style={{ backgroundColor: COLORS.milky }}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT + 40 }}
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
            unfinishedPercent={realStats?.unfinishedPercent || 0}
            finishedPercent={realStats?.finishedPercent || 0}
            schoolRankPercent={realStats?.schoolRankPercent || 0}
          />
        </View>
        <DarkCardGrid />
        {courses && courses.length > 0 && (
          <>
            <View style={styles.allCoursesRow}>
              <AppText style={styles.allCoursesTitle}>For you</AppText>
              {courses.length > 1 && (
                <TouchableOpacity
                  style={styles.seeAllBtnContainer}
                  onPress={() => router.navigate('/(tabs)/material/all-courses')}
                >
                  <AppText style={styles.seeAllBtnText}>See all</AppText>
                </TouchableOpacity>
              )}
            </View>
            <CourseVideoList courses={courses} activeVideoId={activeVideoId} />
          </>
        )}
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
    color: COLORS.white,
    fontWeight: 'bold',
  },
  heroSubtitle: {
    fontSize: 16,
    color: COLORS.white,
    fontStyle: 'italic',
    marginTop: 4,
  },
  customSearchStyle: {
    borderRadius: 30,
    borderWidth: 2,
    borderColor: COLORS.primary,
    elevation: 1,
    paddingLeft: 20,
    backgroundColor: COLORS.white,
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
    color: COLORS.textDark,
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
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  videoScrollSection: {
    marginTop: 16,
  }
});

export default Index;
