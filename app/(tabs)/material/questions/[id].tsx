import QuizResultsModal from '@/components/QuizResultsModal';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { mockQuestions } from '@/constants/data';
import { QuestionOption as Option } from '@/types/screen';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

const TAB_BAR_HEIGHT = 90;


const Index = () => {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<Option['id'] | null>(null);
  const [showResults, setShowResults] = useState(false);

  const current = mockQuestions[currentIndex];

  const handleSearchPress = () => {
    console.log('search pressed');
  };

  const handleOptionPress = (id: Option['id']) => {
    setSelectedId(id);
  };

  const handleNextQuestion = () => {
    if (currentIndex < mockQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedId(null);
    } else {
      setShowResults(true);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setSelectedId(null);
    } else {
      router.back();
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="ANSWER QUESTIONS"
        titleColor={COLORS.primary}
        backgroundColor={COLORS.milky}
        right={
          <TouchableOpacity onPress={handleSearchPress}>
            <Ionicons name="search" size={22} color="red" />
          </TouchableOpacity>
        }
      />

      <View style={styles.screenBody}>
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

          <AppText style={styles.questionText}>{current.text}</AppText>

          <View style={styles.optionsContainer}>
            {current.options.map((opt) => {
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
              { backgroundColor: currentIndex < mockQuestions.length - 1 ? COLORS.blue : COLORS.primary },
              !selectedId && { opacity: 0.6 }
            ]}
            disabled={!selectedId}
            onPress={handleNextQuestion}
          >
            <AppText style={styles.footerBtnText}>
              {currentIndex < mockQuestions.length - 1 ? 'NEXT' : 'SUBMIT'}
            </AppText>
          </TouchableOpacity>
        </View>
      </View>

      <QuizResultsModal
        visible={showResults}
        onClose={() => {
          setShowResults(false);
          router.back();
        }}
        score={37}
        totalQuestions={50}
        totalQuizzesThisMonth={24}
        quizzesCreated={5}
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
