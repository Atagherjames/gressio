import HorizontalCourseCard from '@/components/HorizontalCourseCard';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useGetCourses } from '@/hooks/useCourses';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, TouchableOpacity, View } from 'react-native';

const pills = ['All', 'Popular', 'New'];

const FindCourse = () => {
  const router = useRouter();
  const [activePill, setActivePill] = useState('All');
  const user = useAuthStore((state: any) => state.user);

  const { data: courses, isLoading } = useGetCourses(user?.studyCategory || 'ALL', '');

  const displayedCourses = React.useMemo(() => {
    if (!courses) return [];
    let sorted = [...courses];
    if (activePill === 'New') {
      sorted.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (activePill === 'Popular') {
      sorted.sort((a: any, b: any) => (b.enrollmentsCount || 0) - (a.enrollmentsCount || 0));
    }
    return sorted;
  }, [courses, activePill]);

  return (
    <>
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

        <View style={styles.courseList}>
          {isLoading ? (
            <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} />
          ) : (
            displayedCourses?.map((course: any) => (
              <HorizontalCourseCard
                key={course.id}
                title={course.title}
                author={course.instructor?.firstName && course.instructor?.lastName
                  ? `${course.instructor.firstName} ${course.instructor.lastName}`
                  : course.instructor?.username || 'Gressio Instructor'}
                price={`₦${course.price.toLocaleString()}`}
                duration={`${course.lessonsCount || 0} Lessons`}
                thumbnailUrl={course.thumbnailUrl}
                onPress={() => router.push({
                  pathname: '/(tabs)/material/paid-details/[id]',
                  params: { id: course.id, owned: 'false' }
                })}
              />
            ))
          )}
          {!isLoading && displayedCourses?.length === 0 && (
            <AppText style={{ textAlign: 'center', marginTop: 20, color: COLORS.greyDark }}>No courses found.</AppText>
          )}
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  bannerContainer: {
    height: 220,
    backgroundColor: '#FDE08B', // Soft yellow like mockup
    width: '100%',
  },
  contentContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E1B4B',
    marginBottom: 16,
    marginTop: 20,
  },
  pillsRow: {
    flexDirection: 'row',
    gap: 16, // Increased gap
    marginBottom: 24,
  },
  pill: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: COLORS.white,
  },
  activePill: {
    backgroundColor: COLORS.blue,
  },
  pillText: {
    color: COLORS.greyDark,
    fontWeight: 'bold',
    fontSize: 15,
  },
  activePillText: {
    color: COLORS.white,
  },
  courseList: {
    marginTop: 8,
  },
});

export default FindCourse;
