import { CourseCardProps } from '@/.expo/types/screen';
import COLORS from '@/constants/colors';
import { Route, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CourseMedia from './CourseMedia';

type Props = CourseCardProps & { fullWidth?: boolean };
type AllRoutes = Route;

const CourseCard: React.FC<Props> = ({ course, fullWidth }) => {
  const router = useRouter();

  const handlePress = () => {
    const base = fullWidth ? 'details' : 'preview';
    router.push({
      pathname: `/(tabs)/material/${base}/[id]`,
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
      <Text style={styles.courseTitle}>{course.title}</Text>
      <TouchableOpacity style={styles.seeCourseBtn} onPress={handlePress}>
        <Text style={styles.seeCourseText}>{course.label}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  courseCard: {
    width: '48%',
    backgroundColor: '#fff',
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
    color: '#222',
  },
  seeCourseBtn: {
    backgroundColor: COLORS.blue,
    paddingVertical: 4,
    alignItems: 'center',
    marginTop: 2,
  },
  seeCourseText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
});

export default CourseCard;
