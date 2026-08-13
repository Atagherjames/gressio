import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import HeroGradient from '@/components/ui/HeroGradient';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Defs, Rect } from 'react-native-svg';

const Index = () => {
  const router = useRouter();

  const courses = [
    { id: '1', code: 'MCB 101', title: 'GENERAL MICROBIOLOGY 1' },
    { id: '2', code: 'CHM 101', title: 'GENERAL CHEMISTRY 1' },
    { id: '3', code: 'BIO 101', title: 'GENERAL BIOLOGY 1' },
    { id: '4', code: 'PHY 101', title: 'GENERAL PHYSICS 1' },
    { id: '5', code: 'GST 101', title: 'USE OF ENGLISH' },
    { id: '6', code: 'MTH 101', title: 'GENERAL MATHEMATICS 1' },
  ];

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader title="STUDY" isGradient />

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
            <AppText style={styles.universityText}>UNIJOS</AppText>
            <AppText style={styles.deptText}>MICROBIOLOGY</AppText>
          </View>

          <View style={styles.heroFooter}>
            <View>
              <AppText style={styles.levelText}>100L</AppText>
              <AppText style={styles.semesterText}>2ND SEMESTER</AppText>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <AppText style={styles.statsText}>COURSE   15</AppText>
              <AppText style={styles.statsText}>TOTAL UNIT   45</AppText>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.topicsHeader}>
            <AppText style={styles.topicsTitle}>COURSES</AppText>
            <TouchableOpacity style={styles.addCourseBtn} onPress={() => router.push('/(tabs)/material/add-course')}>
              <AppText style={styles.addCourseBtnText}>+ add course</AppText>
            </TouchableOpacity>
          </View>

          {courses.map((course) => (
            <TouchableOpacity
              key={course.id}
              style={styles.courseCard}
              onPress={() => router.push('/(tabs)/material/course-outline')}
              activeOpacity={0.7}
            >
              <View>
                <AppText style={styles.courseCode}>{course.code}</AppText>
                <AppText style={styles.courseTitle}>{course.title}</AppText>
              </View>
              <Ionicons name="chevron-forward" size={24} color={COLORS.black} />
            </TouchableOpacity>
          ))}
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
