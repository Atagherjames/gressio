import CourseCard from '@/components/CourseCard';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getCourseByIdRequest, getCoursesRequest } from '@/api/routes/courses';
import Spinner from 'react-native-loading-spinner-overlay';

const TAB_BAR_HEIGHT = 90;

const Index = () => {
  const { id } = useLocalSearchParams();

  const { data: course, isLoading: loadingCourse } = useQuery({
    queryKey: ['course', id],
    queryFn: () => getCourseByIdRequest(id as string),
    enabled: !!id,
  });

  const { data: allCourses = [], isLoading: loadingOthers } = useQuery({
    queryKey: ['courses', ''],
    queryFn: () => getCoursesRequest(),
  });

  const otherCourses = allCourses.filter((c: any) => c.id !== id);

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner visible={loadingCourse} color={COLORS.primary} />
      <AppHeader title="Course" />
      <ScrollView
        style={{ backgroundColor: COLORS.milky }}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT, paddingTop: 50 }}
        showsVerticalScrollIndicator={false}
      >
        {course && (
          <View style={styles.coursePreviewCard}>
            <CourseCard
              course={{
                ...course,
                thumbnailUri: course.thumbnailUrl,
                videoUrl: course.lessons?.[0]?.videoUrl
              }}
              fullWidth
            />
          </View>
        )}

        <View style={styles.courseGrid}>
          {otherCourses.map((c: any) => (
            <CourseCard
              key={c.id}
              course={{
                ...c,
                thumbnailUri: c.thumbnailUrl,
                videoUrl: c.lessons?.[0]?.videoUrl
              }}
            />
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  courseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 14,
    marginTop: 8,
  },
  coursePreviewCard: {
    width: '90%',
    alignSelf: 'center',
    alignItems: 'center',
  }
});

export default Index;
