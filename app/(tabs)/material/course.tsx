import CourseCard from '@/components/CourseCard';
import DarkCardGrid from '@/components/DarkGridCard';
import ScreenWrapper from '@/components/ScreenWrapper';
import StatsRow from '@/components/StatsRow';
import AppHeader from '@/components/ui/AppHeader';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import AppText from '@/components/ui/AppText';
import { getCoursesRequest, getCourseStatsRequest } from '@/api/routes/courses';
import { useQuery } from '@tanstack/react-query';

const TAB_BAR_HEIGHT = 90;

const Index = () => {
  const [searchInput, setSearchInput] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');

  const { data: courses = [], isLoading, error } = useQuery({
    queryKey: ['courses', submittedQuery],
    queryFn: () => getCoursesRequest(undefined, submittedQuery),
  });

  const { data: stats } = useQuery({
    queryKey: ['courseStats'],
    queryFn: getCourseStatsRequest,
  });

  console.log('Frontend Courses State:', { count: courses?.length, error, isLoading });

  const handleSearchSubmit = () => {
    setSubmittedQuery(searchInput);
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner visible={isLoading} color={COLORS.primary} />
      <AppHeader title="Materials" />
      <ScrollView
        style={{ backgroundColor: COLORS.milky }}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Bar */}
        <View style={{ marginHorizontal: 14, marginTop: 60 }}>
          <CustomInput
            placeholder="Search Department / Course"
            value={searchInput}
            onChangeText={setSearchInput}
            icon={<Ionicons name="search" size={20} color="#938DA4" />}
            onIconPress={handleSearchSubmit}
            style={styles.customSearchStyle}
          />
        </View>

        {/* Stats Row */}
        <StatsRow 
          unfinishedPercent={stats?.unfinishedPercent}
          finishedPercent={stats?.finishedPercent}
          schoolRankPercent={stats?.schoolRankPercent}
        />

        {/* Button Grid */}
        <DarkCardGrid />

        {/* All Courses Section */}
        <View style={styles.allCoursesRow}>
          <AppText style={styles.allCoursesTitle}>All Courses</AppText>
          <TouchableOpacity style={styles.seeAllBtnContainer}>
            <AppText style={styles.seeAllBtnText}>See all</AppText>
          </TouchableOpacity>
        </View>
        <View style={styles.courseGrid}>
          {courses.length > 0 ? (
            courses.map((course: any) => (
              <CourseCard key={course.id} course={{
                ...course,
                thumbnailUri: course.thumbnailUrl,
                videoUrl: course.lessons?.[0]?.videoUrl
              }} />
            ))
          ) : !isLoading && (
            <AppText style={{ textAlign: 'center', width: '100%', marginTop: 20, color: '#938DA4' }}>No courses found.</AppText>
          )}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  customSearchStyle: {
    borderRadius: 30,
    borderWidth: 2,
    borderColor: COLORS.primary,
    elevation: 1,
    paddingLeft: 20,
    backgroundColor: '#fff',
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
