import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const myCourses = [
  { 
    id: 1, 
    title: 'Product\nDesign v1.0', 
    completed: 14, 
    total: 24,
    bg: '#FEE2E2', // light pink
    progressColor: '#F43F5E',
    btnColor: '#E11D48'
  },
  { 
    id: 2, 
    title: 'Java\nDevelopment', 
    completed: 12, 
    total: 18,
    bg: '#DBEAFE', // light blue
    progressColor: '#3B82F6',
    btnColor: '#2563EB'
  },
  { 
    id: 3, 
    title: 'Visual Design', 
    completed: 10, 
    total: 16,
    bg: '#D1FAE5', // light green
    progressColor: '#10B981',
    btnColor: '#059669'
  },
];

const MyCourses = () => {
  const router = useRouter();

  return (
    <View style={styles.myCoursesContainer}>
      {/* Learned Today Card */}
      <View style={styles.learnedCard}>
        <AppText style={styles.learnedLabel}>Learned today</AppText>
        <AppText style={styles.learnedTime}>
          46min <AppText style={styles.learnedTotal}>/ 60min</AppText>
        </AppText>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '75%', backgroundColor: COLORS.orange }]} />
        </View>
      </View>

      {/* Grid of owned courses */}
      <View style={styles.ownedGrid}>
        {myCourses.map((c) => (
          <TouchableOpacity 
            key={c.id} 
            style={[styles.ownedCard, { backgroundColor: c.bg }]}
            activeOpacity={0.8}
            onPress={() => router.push({
              pathname: '/(tabs)/material/paid-details/[id]',
              params: { id: c.id, owned: 'true' }
            })}
          >
            <AppText style={styles.ownedTitle}>{c.title}</AppText>
            
            <View style={{ marginTop: 'auto' }}>
              <View style={[styles.progressTrack, { backgroundColor: '#FFFFFF99' }]}>
                <View style={[styles.progressFill, { width: `${(c.completed / c.total) * 100}%`, backgroundColor: c.progressColor }]} />
              </View>
              
              <View style={styles.ownedBottomRow}>
                <View>
                  <AppText style={styles.completedLabel}>Completed</AppText>
                  <AppText style={styles.completedCount}>{c.completed}/{c.total}</AppText>
                </View>
                <View style={[styles.playCircle, { backgroundColor: c.btnColor }]}>
                  <Ionicons name="play" size={20} color="#FFF" style={{ marginLeft: 3 }} />
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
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
