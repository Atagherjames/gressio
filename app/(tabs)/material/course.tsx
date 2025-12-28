import CourseCard from '@/components/CourseCard';
import DarkCardGrid from '@/components/DarkGridCard';
import ScreenWrapper from '@/components/ScreenWrapper';
import StatsRow from '@/components/StatsRow';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const TAB_BAR_HEIGHT = 90;

const courses = [
  {
    id: '1',
    title: 'Data Management',
    label: 'See Course',
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', // test URL [web:26]
    // thumbnailUri: 'https://...' // optional if you precompute thumbs
  },
  {
    id: '2',
    title: 'Data Management',
    label: 'See Course',
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  },
  {
    id: '3',
    title: 'Data Management',
    label: 'See Course',
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  },
  {
    id: '4',
    title: 'Data Management',
    label: 'See Course',
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  },
];

const Index = () => {
  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader title="Materials" />
      <ScrollView
        style={{ backgroundColor: COLORS.milky }}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Bar */}
        <View style={styles.searchBarWrapper}>
          <TextInput
            style={styles.searchBarInput}
            placeholder="Search Department / Course"
            placeholderTextColor="#938DA4"
          />
          <Ionicons name="search" size={20} color="#938DA4" />
        </View>

        {/* Stats Row */}
        <StatsRow />

        {/* Button Grid */}
        <DarkCardGrid />

        {/* All Courses Section */}
        <View style={styles.allCoursesRow}>
          <Text style={styles.allCoursesTitle}>All Courses</Text>
          <TouchableOpacity style={styles.seeAllBtnContainer}>
            <Text style={styles.seeAllBtnText}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.courseGrid}>
          {courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  searchBarWrapper: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 30,
    alignItems: 'center',
    paddingHorizontal: 12,
    marginTop: 60,
    marginHorizontal: 14,
    height: 45,
    borderWidth: 2,
    borderColor: COLORS.primary,
    elevation: 1,
  },
  searchBarInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 8,
    color: '#938DA4',
  },
  allCoursesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 14,
    marginTop: 18,
    alignItems: 'center',
  },
  allCoursesTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#222',
  },
  seeAllBtnContainer: {
    backgroundColor: COLORS.red,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seeAllBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  courseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 14,
    marginTop: 8,
  },
});

export default Index;
