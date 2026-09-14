import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Avatar from '@/components/ui/Avatar';
import COLORS from '@/constants/colors';
import { useAuthStore } from '@/store/auth';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, BackHandler, Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { getCourseByIdRequest } from '@/api/routes/courses';
import { useTabStore } from '@/store/tabStore';
import Spinner from 'react-native-loading-spinner-overlay';

const Index = () => {
  const { user } = useAuthStore();
  const router = useRouter();
  const { activeTab } = useTabStore();
  const { courseId, title } = useLocalSearchParams();
  const [courseData, setCourseData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCourseDetails = async () => {
      if (!courseId || courseId === 'undefined') {
        setIsLoading(false);
        return;
      }
      try {
        setIsLoading(true);
        const data = await getCourseByIdRequest(courseId as string);
        setCourseData(data);
      } catch (error) {
        console.error('Failed to fetch course details:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCourseDetails();
  }, [courseId]);

  const handleBack = useCallback(() => {
    router.navigate('/(tabs)/courses');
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
        right={
          <View style={styles.avatarContainer}>
            <Avatar uri={user?.profileImage} size={32} />
          </View>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: 0, paddingBottom: 110 }}>
        {/* Hero Banner */}
        <View style={[styles.heroBanner, { backgroundColor: COLORS.darkPurple, overflow: 'hidden' }]}>
          <View style={styles.heroOverlay}>
            <View style={styles.levelBadge}>
              <AppText style={styles.levelBadgeText}>{user?.level || '100L'}</AppText>
            </View>
            <AppText style={styles.courseCode}>{courseData?.category || 'COURSE'}</AppText>
            <AppText style={styles.courseTitle}>{courseData?.title || (title ? decodeURIComponent(title as string) : 'Course Outline')}</AppText>
            <AppText style={styles.subtitle}>Course outline</AppText>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.topicsHeader}>
            <AppText style={styles.topicsTitle}>TOPICS</AppText>
            <TouchableOpacity style={styles.addCourseBtn} onPress={() => router.navigate(`/(tabs)/add-course?courseId=${courseId}`)}>
              <AppText style={styles.addCourseBtnText}>+ add course outline</AppText>
            </TouchableOpacity>
          </View>

          <Spinner visible={isLoading} color={COLORS.primary} />
          {(!courseId || courseId === 'undefined') ? (
            <View style={{ alignItems: 'center', marginTop: 40 }}>
              <AppText style={{ color: COLORS.grey, textAlign: 'center' }}>No course selected. Please go to the Courses tab and select a course to view its outline.</AppText>
            </View>
          ) : !isLoading && courseData?.lessons?.length > 0 ? (
            courseData.lessons.map((lesson: any, index: number) => (
              <TouchableOpacity
                key={lesson.id}
                style={styles.topicCard}
                activeOpacity={0.7}
                onPress={() => {
                  router.navigate({
                    pathname: '/(tabs)/material/details/[id]',
                    params: {
                      id: lesson.id,
                      courseId: courseId as string,
                      videoUrl: lesson.videoUrl ? encodeURIComponent(lesson.videoUrl) : '',
                      title: encodeURIComponent(lesson.title),
                      description: encodeURIComponent(lesson.description || ''),
                      pdfUrl: lesson.pdfUrl ? encodeURIComponent(lesson.pdfUrl) : '',
                      from: '/(tabs)/course-outline'
                    },
                  });
                }}
              >
                <View>
                  <AppText style={styles.topicNumber}>Topic {index + 1}:</AppText>
                  <AppText style={styles.topicTitle}>{lesson.title}</AppText>
                </View>
                <Ionicons name="chevron-forward" size={24} color={COLORS.black} />
              </TouchableOpacity>
            ))
          ) : !isLoading ? (
            <View style={{ alignItems: 'center', marginTop: 20 }}>
              <AppText style={{ color: COLORS.grey }}>No topics found for this course.</AppText>
            </View>
          ) : null}
          {/* Scrollable Bottom Button - Temporarily commented out
          {courseData?.pdfUrl && (
            <View style={styles.bottomBtnContainer}>
              <TouchableOpacity style={styles.downloadBtn}>
                <AppText style={styles.downloadBtnText}>DOWNLOAD FULL OUTLINE MATERIAL</AppText>
              </TouchableOpacity>
            </View>
          )}
          */}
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
  heroBanner: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.darkPurple,
    overflow: 'hidden',
  },
  heroOverlay: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    justifyContent: 'center',
  },
  levelBadge: {
    position: 'absolute',
    top: 60,
    right: 16,
    backgroundColor: COLORS.orange,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  levelBadgeText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  courseCode: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 32,
  },
  courseTitle: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  subtitle: {
    color: '#D1D5DB',
    fontSize: 14,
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
  topicCard: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    minHeight: 64,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  topicNumber: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 4,
  },
  topicTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.black,
    textTransform: 'uppercase',
  },
  bottomBtnContainer: {
    marginTop: 20,
  },
  downloadBtn: {
    backgroundColor: COLORS.darkPurple,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  downloadBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default Index;
