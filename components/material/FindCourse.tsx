import HorizontalCourseCard from '@/components/HorizontalCourseCard';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useGetCoursesInfinite } from '@/hooks/useCourses';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';

const pills = ['All', 'Popular', 'New'];



const FindCourse = () => {
  const router = useRouter();
  const [activePill, setActivePill] = useState('All');
  const user = useAuthStore((state: any) => state.user);

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetCoursesInfinite('OTHERS', '');

  const displayedCourses = React.useMemo(() => {
    if (!data?.pages) return [];
    let allCourses = data.pages.flatMap((page: any) => {
      if (Array.isArray(page)) return page;
      if (page && Array.isArray(page.data)) return page.data;
      return [];
    });
    if (activePill === 'New') {
      allCourses.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (activePill === 'Popular') {
      allCourses.sort((a: any, b: any) => (b.enrollmentsCount || 0) - (a.enrollmentsCount || 0));
    }
    return allCourses;
  }, [data, activePill]);

  return (
    <FlatList
      data={displayedCourses}
      keyExtractor={(item: any) => item.id}
      contentContainerStyle={{ paddingBottom: 110 }}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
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
          </View>
        </>
      }
      renderItem={({ item: course }) => (
        <View style={{ paddingHorizontal: 20 }}>
          <HorizontalCourseCard
            title={course.title}
            author={course.instructor?.firstName && course.instructor?.lastName
              ? `${course.instructor.firstName} ${course.instructor.lastName}`
              : course.instructor?.username}
            price={`₦${course.price.toLocaleString()}`}
            duration={`${course.lessonsCount || 0} Lessons`}
            thumbnailUrl={course.thumbnailUrl}
            onPress={() => router.navigate({
              pathname: '/(tabs)/material/paid-details/[id]',
              params: { id: course.id, owned: 'false' }
            })}
          />
        </View>
      )}
      ListEmptyComponent={
        !isLoading ? (
          <AppText style={{ textAlign: 'center', marginTop: 20, color: COLORS.greyDark }}>No courses found.</AppText>
        ) : null
      }
      ListFooterComponent={
        isFetchingNextPage || isLoading ? (
          <ActivityIndicator size="large" color={COLORS.primary} style={{ marginVertical: 20 }} />
        ) : null
      }
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      }}
      onEndReachedThreshold={0.5}
    />
  );
};

export default FindCourse;
const styles = StyleSheet.create({
  bannerContainer: {
    height: 220,
    backgroundColor: '#FDE08B',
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
    gap: 16,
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