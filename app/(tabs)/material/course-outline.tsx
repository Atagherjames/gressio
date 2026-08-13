import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useAuthStore } from '@/store/auth';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

const Index = () => {
  const { user } = useAuthStore();
  const router = useRouter();

  const topics = [
    { id: '1', number: 'Topic 1:', title: 'INTRODUCTION TO MICROBIOLOGY' },
    { id: '2', number: 'Topic 2:', title: 'MICROSCOPY' },
    { id: '3', number: 'Topic 3:', title: 'BACTERIA' },
    { id: '4', number: 'Topic 4:', title: 'GROWTH & NUTRITION' },
    { id: '5', number: 'Topic 5:', title: 'CONTROL OF MICROBES' },
    { id: '6', number: 'Topic 6:', title: 'STERILIZATION' },
  ];

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="STUDY"
        isGradient
        right={
          <View style={styles.avatarContainer}>
            <Image
              source={user?.profileImage ? { uri: user.profileImage } : require('@/assets/images/Avatar.png')}
              style={styles.avatar}
            />
          </View>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: 0, paddingBottom: 110 }}>
        {/* Hero Banner */}
        <View style={[styles.heroBanner, { backgroundColor: COLORS.darkPurple, overflow: 'hidden' }]}>
          <View style={styles.heroOverlay}>
            <View style={styles.levelBadge}>
              <AppText style={styles.levelBadgeText}>100L</AppText>
            </View>
            <AppText style={styles.courseCode}>MCB 101</AppText>
            <AppText style={styles.courseTitle}>GENERAL MICROBIOLOGY 1</AppText>
            <AppText style={styles.subtitle}>Course outline</AppText>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.topicsHeader}>
            <AppText style={styles.topicsTitle}>TOPICS</AppText>
            <TouchableOpacity style={styles.addCourseBtn} onPress={() => router.push('/(tabs)/material/add-course')}>
              <AppText style={styles.addCourseBtnText}>+ add course outline</AppText>
            </TouchableOpacity>
          </View>

          {topics.map((topic) => (
            <TouchableOpacity
              key={topic.id}
              style={styles.topicCard}
              activeOpacity={0.7}
              onPress={() => {
                router.push({
                  pathname: '/(tabs)/material/details/[id]',
                  params: { id: topic.id },
                });
              }}
            >
              <View>
                <AppText style={styles.topicNumber}>{topic.number}</AppText>
                <AppText style={styles.topicTitle}>{topic.title}</AppText>
              </View>
              <Ionicons name="chevron-forward" size={24} color={COLORS.black} />
            </TouchableOpacity>
          ))}
          {/* Scrollable Bottom Button */}
          <View style={styles.bottomBtnContainer}>
            <TouchableOpacity style={styles.downloadBtn}>
              <AppText style={styles.downloadBtnText}>DOWNLOAD FULL OUTLINE VIDEO</AppText>
            </TouchableOpacity>
          </View>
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
