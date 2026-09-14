import QuizResultsModal from '@/components/QuizResultsModal';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { QuestionOption as Option } from '@/types/screen';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  BackHandler,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

const TAB_BAR_HEIGHT = 90;

import { useGetCourses } from '@/hooks/useCourses';
import { useAuthStore } from '@/store/auth';
import { useTabStore } from '@/store/tabStore';

const Index = () => {
  const router = useRouter();
  const { topic } = useLocalSearchParams<{ topic?: string }>();
  const { user } = useAuthStore();
  const { activeTab } = useTabStore();
  const { data: courses } = useGetCourses();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, Option['id']>>({});
  const [selectedId, setSelectedId] = useState<Option['id'] | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchQuestions = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      let promptTopic = '';

      const coursesList = Array.isArray(courses) ? courses : (courses as any)?.data || [];
      const enrolledCoursesText = coursesList
        .filter((c: any) => c.isEnrolled)
        .map((c: any) => c.title)
        .join(', ');

      if (topic) {
        promptTopic = topic;
      } else if (enrolledCoursesText) {
        promptTopic = enrolledCoursesText;
      } else if (user?.department) {
        promptTopic = `${user.department}${user.level ? ` (${user.level} level)` : ''}`;
      } else if (user?.courseOfStudy) {
        promptTopic = `${user.courseOfStudy}${user.level ? ` (${user.level} level)` : ''}`;
      } else if (user?.aspirantCourseOfChoice) {
        promptTopic = user.aspirantCourseOfChoice;
      } else if (user?.faculty) {
        promptTopic = user.faculty;
      } else {
        promptTopic = 'University General Studies and Sciences';
      }

      console.log('[AnswerPQ] Final AI Prompt Topic Selected:', promptTopic);

      const promptText = `Generate 10 practice questions for the topic: ${promptTopic}.`;

      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${process.env.EXPO_PUBLIC_GEMINI_API_KEY?.trim()}`,
        {
          system_instruction: {
            parts: { text: `You are a helpful tutor generating multiple-choice practice questions. Return ONLY a valid JSON array of objects without any markdown formatting. Each object should have: "id" (number), "text" (the question string), "options" (array of exactly 4 objects with "id" as "A", "B", "C", "D" and "text" as the option string), and "answerId" (the ID of the correct option).` }
          },
          contents: [
            {
              role: 'user',
              parts: [{ text: promptText }]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            response_mime_type: 'application/json',
          }
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      let content = response.data.candidates[0].content.parts[0].text.trim();
      if (content.startsWith('```json')) {
        content = content.replace(/^```json\n/, '').replace(/\n```$/, '');
      }
      const generatedQuestions = JSON.parse(content);
      setQuestions(generatedQuestions);
    } catch (error: any) {

      let msg = 'Failed to generate questions';
      if (error?.response?.data?.error?.message) {
        msg = error.response.data.error.message;
      } else if (error?.response?.data?.message) {
        msg = error.response.data.message;
      } else if (error?.message) {
        msg = error.message;
      }
      console.log(msg);
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  }, [topic, courses, user]);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  const current = questions[currentIndex];

  const handleBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/(tabs)/material/student');
    }
  }, [router]);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        handleBack();
        return true;
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [handleBack])
  );



  const handleOptionPress = (id: Option['id']) => {
    setSelectedId(id);
    setUserAnswers((prev) => ({ ...prev, [currentIndex]: id }));
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setSelectedId(userAnswers[nextIndex] || null);
    } else {
      setShowResults(true);
    }
  };

  const handleSearchPress = () => {
    console.log('search pressed');
  };

  const handlePreviousQuestion = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      setSelectedId(userAnswers[prevIndex] || null);
    } else {
      handleBack();
    }
  };

  const calculatedScore = questions.reduce((acc, q, idx) => {
    return acc + (userAnswers[idx] === q.answerId ? 1 : 0);
  }, 0);

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="ANSWER QUESTIONS"
        titleColor={COLORS.primary}
        backgroundColor={COLORS.milky}
        left={
          <TouchableOpacity onPress={handleBack}>
            <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
          </TouchableOpacity>
        }
      // right={
      //   <TouchableOpacity onPress={handleSearchPress}>
      //     <Ionicons name="search" size={22} color="red" />
      //   </TouchableOpacity>
      // }
      />

      <Spinner visible={isLoading} color={COLORS.primary} textContent={'Generating Questions...'} textStyle={{ color: COLORS.primary, fontSize: 16 }} />

      <View style={styles.screenBody}>
        {errorMessage && !isLoading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
            <Ionicons name="warning-outline" size={48} color={COLORS.primary} style={{ marginBottom: 16 }} />
            <AppText style={{ color: COLORS.primary, fontSize: 16, textAlign: 'center', marginBottom: 24, fontWeight: '600' }}>
              {errorMessage}
            </AppText>
            <TouchableOpacity
              style={[styles.footerBtn, { flex: 0, backgroundColor: COLORS.blue, paddingHorizontal: 40, width: '100%' }]}
              onPress={fetchQuestions}
            >
              <AppText style={styles.footerBtnText}>RETRY</AppText>
            </TouchableOpacity>
          </View>
        ) : !isLoading && questions.length > 0 ? (
          <>
            {/* Scrollable content */}
            <ScrollView
              style={{ flex: 1, backgroundColor: COLORS.milky }}
              contentContainerStyle={{
                paddingHorizontal: 16,
                paddingTop: 100,
                paddingBottom: 24,
              }}
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.questionNumberBadge}>
                <AppText style={styles.questionNumberText}>
                  Question {currentIndex + 1}
                </AppText>
              </View>

              <AppText style={styles.questionText}>{current?.text}</AppText>

              <View style={styles.optionsContainer}>
                {current?.options.map((opt: any) => {
                  const isSelected = opt.id === selectedId;
                  return (
                    <TouchableOpacity
                      key={opt.id}
                      activeOpacity={0.8}
                      style={[
                        styles.optionRow,
                        isSelected && styles.optionRowSelected,
                      ]}
                      onPress={() => handleOptionPress(opt.id)}
                    >
                      <View style={[styles.optionCircle, isSelected && styles.optionCircleSelected]}>
                        <AppText style={[styles.optionCircleText, isSelected && styles.optionCircleTextSelected]}>{opt.id}</AppText>
                      </View>
                      <AppText style={[styles.optionText, isSelected && styles.optionTextSelected]}>{opt.text}</AppText>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>

            {/* Fixed footer button above tab bar */}
            <View style={styles.footer}>
              <TouchableOpacity
                style={[styles.footerBtn, { backgroundColor: COLORS.blue }]}
                onPress={handlePreviousQuestion}
              >
                <AppText style={styles.footerBtnText}>PREVIOUS</AppText>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.footerBtn,
                  { backgroundColor: currentIndex < questions.length - 1 ? COLORS.blue : COLORS.primary },
                  !selectedId && { opacity: 0.6 }
                ]}
                disabled={!selectedId}
                onPress={handleNextQuestion}
              >
                <AppText style={styles.footerBtnText}>
                  {currentIndex < questions.length - 1 ? 'NEXT' : 'SUBMIT'}
                </AppText>
              </TouchableOpacity>
            </View>
          </>
        ) : null}
      </View>

      <QuizResultsModal
        visible={showResults}
        onClose={() => {
          setShowResults(false);
          handleBack();
        }}
        score={calculatedScore}
        totalQuestions={questions.length || 50}
        totalQuizzesThisMonth={24}
        questionsAttempted={Object.keys(userAnswers).length}
        progress={21}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  screenBody: {
    flex: 1,
    paddingBottom: TAB_BAR_HEIGHT,
  },

  questionNumberBadge: {
    backgroundColor: COLORS.primary,
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  questionNumberText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 15,
  },
  questionText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 20,
    lineHeight: 24,
  },
  optionsContainer: {
    gap: 12,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    height: 55,
    paddingHorizontal: 16,
  },
  optionRowSelected: {
    backgroundColor: COLORS.pinkRed,
  },
  optionCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: COLORS.pureBlack,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    backgroundColor: COLORS.white,
  },
  optionCircleSelected: {
    borderColor: COLORS.white,
    backgroundColor: COLORS.pinkRed,
  },
  optionCircleText: {
    fontWeight: '700',
    fontSize: 15,
    color: COLORS.primary,
  },
  optionCircleTextSelected: {
    color: COLORS.white,
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },
  optionTextSelected: {
    color: COLORS.white,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 10,
    backgroundColor: COLORS.milky,
    gap: 20,
  },
  footerBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerBtnText: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: 12,
  },
});

export default Index;
