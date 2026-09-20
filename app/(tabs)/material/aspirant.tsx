import DownloadIcon from "@/assets/images/icons/download-icon.svg";
import SpaceIcon from "@/assets/images/icons/myspace.svg";
import StudyAI from "@/assets/images/icons/study-ai.svg";
import StudyProgress from "@/assets/images/icons/study-progress.svg";
import ComingSoonModal from '@/components/ComingSoonModal';
import CourseVideoList from '@/components/CourseVideoList';
import ScreenWrapper from '@/components/ScreenWrapper';
import StatsRow from '@/components/StatsRow';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import HeroGradient from '@/components/ui/HeroGradient';
import COLORS from '@/constants/colors';
import { useGetCourses } from '@/hooks/useCourses';
import { useGetStudentStats } from '@/hooks/useUserStats';
import { useAuthStore } from '@/store/auth';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, BackHandler, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Defs, Rect } from 'react-native-svg';

const TAB_BAR_HEIGHT = 120;

const Index = () => {
  const { user } = useAuthStore();
  const { data: courses, isLoading: coursesLoading } = useGetCourses('STUDENT', undefined, 1, 5);
  const { data: realStats, isLoading: statsLoading } = useGetStudentStats();
  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);
  const [comingSoonVisible, setComingSoonVisible] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState('');
  const router = useRouter();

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

  return (
    <ScreenWrapper bg={COLORS.milky}>
      {(coursesLoading || statsLoading) && (
        <View style={{ position: 'absolute', top: 120, left: 0, right: 0, zIndex: 10, alignItems: 'center' }}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      )}
      <AppHeader
        isGradient
        showBack={false}
        rightContainerStyle={{ width: 'auto', paddingLeft: 10, alignItems: 'flex-end' }}
        right={<TouchableOpacity style={styles.headerRightBtn} onPress={() => WebBrowser.openBrowserAsync('https://efacility.jamb.gov.ng/')}>
          <AppText style={styles.headerRightText}>CHECK ADMISSION STATUS</AppText>
        </TouchableOpacity>}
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
                <HeroGradient id="heroGradAspirant" />
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" fill="url(#heroGradAspirant)" />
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

        {/* Action Row */}
        <View style={styles.actionRow}>
          {[
            { icon: <StudyProgress width={25} height={25} />, label: 'Study progress', route: null, comingSoon: true },
            { icon: <SpaceIcon width={25} height={25} />, label: 'My Space', route: '/(tabs)/space', comingSoon: false },
            { icon: <StudyAI width={30} height={22} />, label: 'Study AI', route: '/(tabs)/studyai', comingSoon: true },
            { icon: <DownloadIcon width={21} height={21} />, label: 'Download', route: '/(tabs)/downloads', comingSoon: false }
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.actionBox}
              onPress={() => {
                if (item.comingSoon || !item.route) {
                  setSelectedFeature(item.label);
                  setComingSoonVisible(true);
                } else {
                  router.navigate(item.route as any);
                }
              }}
            >
              <View style={{ height: 30, justifyContent: 'center', alignItems: 'center' }}>
                {item.icon}
              </View>
              <AppText style={styles.actionText}>{item.label}</AppText>
            </TouchableOpacity>
          ))}
        </View>

        <ComingSoonModal
          visible={comingSoonVisible}
          onClose={() => setComingSoonVisible(false)}
          title={selectedFeature}
        />

        {/* Video Section */}
        <View style={styles.allCoursesRow}>
          <AppText style={styles.allCoursesTitle}>For you</AppText>
          {/* <TouchableOpacity
            style={styles.seeAllBtnContainer}
            onPress={() => router.navigate('/(tabs)/material/all-courses')}
          >
            <AppText style={styles.seeAllBtnText}>See all</AppText>
          </TouchableOpacity> */}
        </View>
        <CourseVideoList courses={courses} activeVideoId={activeVideoId} />

        {/* Links List */}
        <View style={styles.linksContainer}>
          {[
            // { title: 'Watch useful video', url: '' },
            { title: 'Check admission requirements', url: 'https://ibass.jamb.gov.ng/eligibility-checker' },
            { title: 'Follow jamb update', url: 'https://www.jamb.gov.ng/news' },
            // { title: 'Talk to current student', url: '' }
          ].map((link, idx) => {
            if (!link) return null;
            return (
              <TouchableOpacity
                key={idx}
                style={styles.linkRow}
                onPress={() => {
                  if (link.url) WebBrowser.openBrowserAsync(link.url);
                }}
              >
                <AppText style={styles.linkText}>{link.title}</AppText>
                <Ionicons name="chevron-forward" size={20} color={COLORS.primary} />
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  headerRightBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  headerRightText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: 'bold',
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
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    marginTop: 20,
  },
  actionBox: {
    backgroundColor: COLORS.darkPurple,
    width: '23%',
    aspectRatio: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  actionText: {
    color: COLORS.white,
    fontSize: 10,
    textAlign: 'center',
  },
  videoScrollSection: {
    marginTop: 24,
  },
  linksContainer: {
    marginHorizontal: 14,
    marginTop: 24,
    gap: 8,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.milky,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  linkText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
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
  }
});

export default Index;
