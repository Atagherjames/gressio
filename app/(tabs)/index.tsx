import Announcement from '@/components/home/Announcement';
import HomeHeader from '@/components/home/HomeHeader';
import NavGrid from '@/components/home/NavGrid';
import QuickActions from '@/components/home/QuickActions';
import ScheduleCard from '@/components/home/ScheduleCard';
import StudyAIBanner from '@/components/home/StudyAIBanner';
import WelcomeBanner from '@/components/home/WelcomeBanner';
import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

export default function Dashboard() {
  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <HomeHeader />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <WelcomeBanner />
        <ScheduleCard />
        <NavGrid />
        <Announcement />
        <QuickActions />
        <StudyAIBanner />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 60,
  },
});
