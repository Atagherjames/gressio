import FindCourse from '@/components/material/FindCourse';
import MyCourses from '@/components/material/MyCourses';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Avatar from '@/components/ui/Avatar';
import COLORS from '@/constants/colors';
import { useGetCourses } from '@/hooks/useCourses';
import { useAuthStore } from '@/store/auth';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback } from 'react';
import { BackHandler, Image, ScrollView, StyleSheet, View } from 'react-native';

import Spinner from 'react-native-loading-spinner-overlay';

const TAB_BAR_HEIGHT = 90;

const Index = () => {
  const { user } = useAuthStore();
  const router = useRouter();
  const { data: courses, isLoading } = useGetCourses('OTHERS');
  const enrolledCourses = courses?.filter((c: any) => c.isEnrolled) || [];
  const hasBoughtCourses = enrolledCourses.length > 0;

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
      <Spinner visible={isLoading} color={COLORS.primary} />
      {!isLoading && (
        hasBoughtCourses ? (
          <>
            <AppHeader
              title="My courses"
              isGradient
              showBack={false}
              titleColor={COLORS.primary}
              backgroundColor={COLORS.milky}
            />
            <ScrollView
              style={{ flex: 1 }}
              contentContainerStyle={{ paddingTop: 60, paddingBottom: TAB_BAR_HEIGHT + 20 }}
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
              <MyCourses courses={enrolledCourses} />
            </ScrollView>
          </>
        ) : (
          <>
            <View style={styles.findCourseHeader}>
              <AppText style={styles.findCourseTitle}>FIND A COURSE</AppText>
              <View style={styles.avatarContainer}>
                <Avatar uri={user?.profileImage} size={36} />
              </View>
            </View>
            <View style={{ flex: 1 }}>
              <FindCourse />
            </View>
          </>
        )
      )}
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  findCourseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: COLORS.milky,
  },
  findCourseTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1E1B4B',
  },
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
});

export default Index;
