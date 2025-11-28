import { CourseCardProps } from '@/.expo/types/screen';
import COLORS from '@/constants/colors';
import { Route, useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = CourseCardProps & { fullWidth?: boolean };
type AllRoutes = Route;

const CourseCard: React.FC<Props> = ({ course, fullWidth }) => {
  const router = useRouter();

const handlePress = () => {
  const base = fullWidth ? "details" : "preview";
  router.push({
    pathname: `/(tabs)/material/${base}/[id]`,
    params: { id: String(course.id) },
  });
};

  return (
    <View style={[styles.courseCard, fullWidth && styles.fullWidthCard]}>
      <Image
        source={course.image}
        style={[styles.courseImage, fullWidth && styles.fullWidthImage]}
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
  courseImage: {
    width: '100%',
    height: 90,
    backgroundColor: '#eee',
  },
  // taller image when fullWidth is true
  fullWidthImage: {
    height: 140, 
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
