import { CourseCardProps } from '@/.expo/types/screen';
import COLORS from '@/constants/colors';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CourseCard: React.FC<CourseCardProps> = ({ course }) => (
  <View style={styles.courseCard}>
    <Image source={course.image} style={styles.courseImage} />
    <Text style={styles.courseTitle}>{course.title}</Text>
    <TouchableOpacity style={styles.seeCourseBtn}>
      <Text style={styles.seeCourseText}>{course.label}</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  courseCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 8,
    marginBottom: 10,
    elevation: 2,
  },
  courseImage: {
    width: '100%',
    height: 90,
    backgroundColor: '#eee',
  },
  courseTitle: {
    marginVertical: 6,
    fontWeight: 400,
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
