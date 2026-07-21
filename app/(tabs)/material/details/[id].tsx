import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import AppText from '@/components/ui/AppText';
import { useQuery } from '@tanstack/react-query';
import { getCourseByIdRequest } from '@/api/routes/courses';
import Spinner from 'react-native-loading-spinner-overlay';
import CourseMedia from '@/components/CourseMedia';

const TAB_BAR_HEIGHT = 90;

const Index = () => {
  const { id } = useLocalSearchParams();

  const { data: course, isLoading } = useQuery({
    queryKey: ['course', id],
    queryFn: () => getCourseByIdRequest(id as string),
    enabled: !!id,
  });

  const handleSearchPress = () => {
    console.log('search pressed');
  };

  const handleStepPress = (stepLabel: string) => {
    console.log('step pressed:', stepLabel);
  };

  const handleAskQuestion = () => {
    if (!course) return;
    router.push({
      pathname: '/(tabs)/material/ask/[id]',
      params: { id: course.id, courseId: course.id, title: course.title },
    }); 
  };

  const handleAnswerQuestions = () => {
    if (!course) return;
    router.push({
      pathname: '/(tabs)/material/questions/[id]',
      params: { id: course.id, courseId: course.id, title: course.title },
    }); 
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner visible={isLoading} color={COLORS.primary} />
      <AppHeader
        right={
          /* <TouchableOpacity onPress={handleSearchPress}>
            <Ionicons name="search" size={22} color="red" />
          </TouchableOpacity> */
          null
        }
        backgroundColor={COLORS.milky}
      />

      {/* Title section under header */}
      <View style={styles.titleBar}>
        <AppText style={styles.titleText}>Title: {course?.title}</AppText>
      </View>

      <ScrollView
        style={{ backgroundColor: COLORS.milky }}
        contentContainerStyle={{
          paddingBottom: TAB_BAR_HEIGHT,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero / video preview area */}
        {course && (
          <View style={styles.heroContainer}>
            <CourseMedia
              fullWidth={true}
              thumbnailUri={course.thumbnailUrl}
              videoUrl={course.lessons?.[0]?.videoUrl}
            />
          </View>
        )}

        {/* Stepper row */}
        <View style={{ marginTop: 12, backgroundColor: COLORS.white, padding:5}}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.stepperScrollContent}
          >
            {course?.lessons?.map((step: any, index: number) => {
              const isActive = index === 0;
              const isLast = index === (course.lessons.length - 1);

              return (
                <View key={step.id || index} style={styles.stepItem}>
                  <View style={styles.stepRow}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => handleStepPress(step.title)}
                      style={[
                        styles.stepBubble,
                        isActive && styles.stepBubbleActive,
                      ]}
                    >
                      <AppText
                        style={[
                          styles.stepLabel,
                          isActive && styles.stepLabelActive,
                        ]}
                      >
                        Module {index + 1}
                      </AppText>
                    </TouchableOpacity>

                    {!isLast && <View style={styles.stepConnector} />}
                  </View>

                  <AppText style={[styles.stepTime, isLast && { marginLeft: 0 }]}>{step.durationMinutes} min</AppText>
                </View>
              );
            })}
          </ScrollView>
        </View>

        {/* Content card */}
        <View style={styles.contentCard}>
          <AppText style={styles.sectionTitle}>Description</AppText>

          <AppText style={styles.descriptionText}>
            {course?.description || 'No description available for this course.'}
          </AppText>
        </View>

        {/* Buttons below description */}
        {/* <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.primaryBtn} onPress={handleAskQuestion}>
            <AppText style={styles.primaryBtnText}>ASK QUESTION</AppText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={handleAnswerQuestions}
          >
            <AppText style={styles.secondaryBtnText}>ANSWER QUESTIONS</AppText>
          </TouchableOpacity>
        </View> */}
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  titleBar: {
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 8,
    backgroundColor: '#938DA4',
  },
  titleText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.white,
  },

  heroContainer: {
    width: '100%',
    alignItems: 'center',
  },
  heroImage: {
    width: '100%',
    height: 220,
    backgroundColor: '#000',
  },

  // stepper
  stepperScrollContent: {
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  stepItem: {
    alignItems: 'center',
    flexDirection: 'column',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepBubble: {
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: COLORS.blue,
    backgroundColor: COLORS.blue,
  },
  stepBubbleActive: {
    backgroundColor: COLORS.blue,
  },
  stepLabel: {
    fontSize: 11,
    color: COLORS.white,
    fontWeight: '600',
  },
  stepLabelActive: {
    color: COLORS.white,
  },
  stepConnector: {
    height: 2,
    backgroundColor: COLORS.primary,
    marginHorizontal: 0,
    width: 40,
  },
  stepTime: {
    marginTop: 4,
    fontSize: 10,
    color: '#6b7280',
    marginLeft:-34
  },

  contentCard: {
    marginTop: 12,
    marginHorizontal: 12,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#BFC3FF',
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 6,
  },
  descriptionText: {
    fontSize: 12,
    lineHeight: 18,
    color: '#222222',
    marginBottom: 10,
  },

  actionsContainer: {
    marginTop: 12,
    marginHorizontal: 12,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  primaryBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  secondaryBtn: {
    backgroundColor: '#BFC3FF',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 14,
  },
});

export default Index;
