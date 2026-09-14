import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useGetCourseStats } from '@/hooks/useCourses';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

interface MyCoursesProps {
  courses: any[];
}

const COLOR_PRESETS = [
  { bg: '#FEE2E2', progressColor: '#F43F5E', btnColor: '#E11D48' },
  { bg: '#DBEAFE', progressColor: '#3B82F6', btnColor: '#2563EB' },
  { bg: '#D1FAE5', progressColor: '#10B981', btnColor: '#059669' },
  { bg: '#FEF3C7', progressColor: '#F59E0B', btnColor: '#D97706' },
  { bg: '#F3E8FF', progressColor: '#A855F7', btnColor: '#7E22CE' },
];

const MyCourses = ({ courses = [] }: MyCoursesProps) => {
  const router = useRouter();
  const { data: stats } = useGetCourseStats();

  const learnedTodayMin = stats?.learnedTodayMin || 0;
  const learnedTotalMin = stats?.learnedTotalMin || 60;
  const progressPercent = Math.min((learnedTodayMin / learnedTotalMin) * 100, 100);

  return (
    <View style={styles.myCoursesContainer}>
      {/* Learned Today Card */}
      <View style={styles.learnedCard}>
        <AppText style={styles.learnedLabel}>Learned today</AppText>
        <AppText style={styles.learnedTime}>
          {learnedTodayMin}min <AppText style={styles.learnedTotal}>/ {learnedTotalMin}min</AppText>
        </AppText>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progressPercent || 0}%`, backgroundColor: COLORS.orange }]} />
        </View>
      </View>

      {/* Grid of owned courses */}
      <View style={styles.ownedGrid}>
        {courses.map((c, index) => {
          const colors = COLOR_PRESETS[index % COLOR_PRESETS.length];
          const totalLessons = c.lessonsCount || 1; // Fallback to 1 to avoid division by zero
          const progressPercent = c.progressPercent || 0;
          const completedLessons = Math.round((progressPercent / 100) * totalLessons);

          return (
            <TouchableOpacity
              key={c.id}
              style={[styles.ownedCard, { backgroundColor: colors.bg }]}
              activeOpacity={0.8}
              onPress={() => router.navigate({
                pathname: '/(tabs)/material/paid-details/[id]',
                params: { id: c.id, owned: 'true' }
              })}
            >
              <AppText style={styles.ownedTitle} numberOfLines={2}>{c.title}</AppText>

              <View style={{ marginTop: 'auto' }}>
                <View style={[styles.progressTrack, { backgroundColor: '#FFFFFF99' }]}>
                  <View style={[styles.progressFill, { width: `${progressPercent}%`, backgroundColor: colors.progressColor }]} />
                </View>

                <View style={styles.ownedBottomRow}>
                  <View>
                    <AppText style={styles.completedLabel}>Completed</AppText>
                    <AppText style={styles.completedCount}>{completedLessons}/{totalLessons}</AppText>
                  </View>
                  <View style={[styles.playCircle, { backgroundColor: colors.btnColor }]}>
                    <Ionicons name="play" size={20} color="#FFF" style={{ marginLeft: 3 }} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  myCoursesContainer: {
    paddingHorizontal: 20,
  },
  learnedCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  learnedLabel: {
    color: COLORS.greyMedium,
    fontSize: 14,
    marginBottom: 8,
  },
  learnedTime: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 12,
  },
  learnedTotal: {
    fontSize: 16,
    color: COLORS.greyMedium,
    fontWeight: 'normal',
  },
  progressTrack: {
    height: 6,
    backgroundColor: COLORS.milky,
    borderRadius: 3,
    overflow: 'hidden',
    width: '100%',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  ownedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  ownedCard: {
    width: '47%',
    aspectRatio: 0.8,
    borderRadius: 20,
    padding: 16,
    flexDirection: 'column',
  },
  ownedTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 10,
  },
  ownedBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 12,
  },
  completedLabel: {
    fontSize: 12,
    color: COLORS.textDark,
    marginBottom: 2,
  },
  completedCount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  playCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  }
});

export default MyCourses;
