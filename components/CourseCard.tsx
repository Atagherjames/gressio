import { CourseCardComponentProps } from '@/types/course';
import COLORS from '@/constants/colors';
import { Route, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';
import CourseMedia from './CourseMedia';

const CourseCard: React.FC<CourseCardComponentProps> = ({ course, fullWidth, onPress }) => {
  const router = useRouter();

  const handlePress = () => {
    if (onPress) {
      onPress();
      return;
    }
    const base = fullWidth ? 'details' : 'preview';
    router.navigate({
      pathname: `/(tabs)/material/${base}/[id]` as any,
      params: { id: String(course.id) },
    });
  };

  return (
    <View style={[styles.courseCard, fullWidth && styles.fullWidthCard]}>
      <CourseMedia
        videoUrl={course.videoUrl}
        thumbnailUri={course.thumbnailUri}
        fullWidth={fullWidth}
      />
      <AppText style={styles.courseTitle}>{course.title || 'Untitled Course'}</AppText>
      <TouchableOpacity style={styles.seeCourseBtn} onPress={handlePress}>
        <AppText style={styles.seeCourseText}>{course.label || 'See Course'}</AppText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  courseCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    padding: 8,
    marginBottom: 10,
    elevation: 2,
  },
  fullWidthCard: {
    width: '100%',
  },
  courseTitle: {
    marginVertical: 6,
    fontWeight: '400',
    fontSize: 14,
    color: COLORS.primary,
  },
  seeCourseBtn: {
    backgroundColor: COLORS.blue,
    paddingVertical: 4,
    alignItems: 'center',
    marginTop: 2,
  },
  seeCourseText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 13,
  },
});

export default CourseCard;
