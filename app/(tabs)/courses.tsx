import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import HeroGradient from '@/components/ui/HeroGradient';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, BackHandler, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Defs, Rect } from 'react-native-svg';

import { getCoursesRequest } from '@/api/routes/courses';
import { useAuthStore } from '@/store/auth';
import { useTabStore } from '@/store/tabStore';
import * as Burnt from '@/utils/toast';

const Index = () => {
  const router = useRouter();
  const { activeTab } = useTabStore();
  const { user } = useAuthStore();
  const [courses, setCourses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        setIsLoading(true);
        const data = await getCoursesRequest(undefined, undefined, 1, 50, true);
        setCourses(Array.isArray(data) ? data : data?.data || []);
      } catch (error: any) {
        Burnt.toast({ title: 'Error', message: error.response?.data?.message || 'Failed to fetch courses', preset: 'error' });
      } finally {
        setIsLoading(false);
      }
    };
    fetchMyCourses();
  }, []);

  const handleBack = useCallback(() => {
    router.navigate('/(tabs)/material/student');
  }, [router]);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        handleBack();
        return true;
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [handleBack])
  );

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="STUDY"
        isGradient
        left={
          <TouchableOpacity onPress={handleBack}>
            <Ionicons name="arrow-back" size={22} color={COLORS.white} />
          </TouchableOpacity>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: 0, paddingBottom: 110 }}>
        {/* Hero Banner */}
        <View style={styles.heroBanner}>
          <View style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
            <Svg width="100%" height="100%" preserveAspectRatio="none">
              <Defs>
                <HeroGradient id="heroGrad" />
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" fill="url(#heroGrad)" />
            </Svg>
          </View>
          <View style={styles.changeSemesterRow}>
            <TouchableOpacity>
              <AppText style={styles.changeSemesterText}>Change Semester</AppText>
            </TouchableOpacity>
          </View>

          <View style={styles.centerHero}>
            <AppText style={styles.universityText}>{user?.university?.toUpperCase()}</AppText>
            <AppText style={styles.deptText}>{user?.department?.toUpperCase()}</AppText>
          </View>

          <View style={styles.heroFooter}>
            <View>
              <AppText style={styles.levelText}>{user?.level?.toUpperCase()}</AppText>
              <AppText style={styles.semesterText}>{user?.semester?.toUpperCase()}</AppText>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <AppText style={styles.statsText}>COURSE   {courses.length}</AppText>
              <AppText style={styles.statsText}>TOTAL UNIT   {courses.reduce((acc, c) => acc + (c.creditUnit || 0), 0)}</AppText>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.topicsHeader}>
            <AppText style={styles.topicsTitle}>COURSES</AppText>
            <TouchableOpacity style={styles.addCourseBtn} onPress={() => router.navigate('/(tabs)/add-course')}>
              <AppText style={styles.addCourseBtnText}>+ add course</AppText>
            </TouchableOpacity>
          </View>

          {isLoading ? (
            <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} />
          ) : courses.length === 0 ? (
            <AppText style={{ textAlign: 'center', marginTop: 20 }}>No courses found. Add a course to get started.</AppText>
          ) : (
            courses.map((course) => (
              <TouchableOpacity
                key={course.id}
                style={styles.courseCard}
                onPress={() => router.navigate({
                  pathname: '/(tabs)/course-outline',
                  params: {
                    courseId: course.id,
                    title: encodeURIComponent(course.title),
                    from: '/(tabs)/courses'
                  }
                } as any)}
                activeOpacity={0.7}
              >
                <View>
                  <AppText style={styles.courseCode}>{course.category || 'COURSE'}</AppText>
                  <AppText style={styles.courseTitle}>{course.title}</AppText>
                </View>
                <Ionicons name="chevron-forward" size={24} color={COLORS.black} />
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  heroBanner: {
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 80,
    minHeight: 220,
    justifyContent: 'space-between',
  },
  changeSemesterRow: {
    alignItems: 'flex-end',
  },
  changeSemesterText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 12,
  },
  centerHero: {
    alignItems: 'center',
    marginVertical: 10,
  },
  universityText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 4,
  },
  deptText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 32,
    letterSpacing: 1,
  },
  heroFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  levelText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 20,
  },
  semesterText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 10,
  },
  statsText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 2,
  },
  content: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  topicsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  topicsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  addCourseBtn: {
    backgroundColor: COLORS.deepPurple,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCourseBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 10,
  },
  courseCard: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    minHeight: 64,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  courseCode: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 4,
  },
  courseTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.black,
  },
});

export default Index;
