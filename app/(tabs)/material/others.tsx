import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View, Image } from 'react-native';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import ScreenWrapper from '@/components/ScreenWrapper';
import HorizontalCourseCard from '@/components/HorizontalCourseCard';
import COLORS from '@/constants/colors';
import { useAuthStore } from '@/store/auth';

const TAB_BAR_HEIGHT = 90;

const OthersDashboard = () => {
  const { user } = useAuthStore();
  const [activePill, setActivePill] = useState('All');

  const pills = ['All', 'Popular', 'New'];

  const mockCourses = [
    { id: 1, title: 'Product Design v1.0', author: 'Robertson Connie', price: '$190', duration: '16 hours' },
    { id: 2, title: 'Java Development', author: 'Nguyen Shane', price: '$190', duration: '16 hours' },
    { id: 3, title: 'Visual Design', author: 'Bert Pullman', price: '$250', duration: '14 hours' },
  ];

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="FIND A COURSE"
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
        {/* Banner Area */}
        <View style={styles.bannerContainer} />

        <View style={styles.contentContainer}>
          <AppText style={styles.sectionTitle}>Choose your preferred course</AppText>
          
          {/* Pills Row */}
          <View style={styles.pillsRow}>
            {pills.map((pill) => (
              <TouchableOpacity
                key={pill}
                style={[styles.pill, activePill === pill && styles.activePill]}
                onPress={() => setActivePill(pill)}
              >
                <AppText style={[styles.pillText, activePill === pill && styles.activePillText]}>
                  {pill}
                </AppText>
              </TouchableOpacity>
            ))}
          </View>

          {/* Courses List */}
          <View style={styles.courseList}>
            {mockCourses.map((course) => (
              <HorizontalCourseCard
                key={course.id}
                title={course.title}
                author={course.author}
                price={course.price}
                duration={course.duration}
              />
            ))}
          </View>
        </View>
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
  bannerContainer: {
    width: '100%',
    height: 250,
    backgroundColor: '#FDE047', // Yellow banner
  },
  contentContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 16,
  },
  pillsRow: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 12,
  },
  pill: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  activePill: {
    backgroundColor: COLORS.blue,
  },
  pillText: {
    color: '#A0AEC0',
    fontWeight: '600',
    fontSize: 14,
  },
  activePillText: {
    color: '#fff',
  },
  courseList: {
    marginTop: 8,
  }
});

export default OthersDashboard;
