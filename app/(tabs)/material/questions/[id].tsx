import { QuestionOption as Option } from '@/types/screen';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { mockQuestions } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import AppText from '@/components/ui/AppText';

const TAB_BAR_HEIGHT = 90;


const Index = () => {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<Option['id'] | null>(null);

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
          <AppText style={styles.questionNumber}>
            Question {currentIndex + 1}
          </AppText>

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
            style={[
              styles.nextButton,
              !selectedId && { opacity: 0.6 },
              currentIndex < mockQuestions.length - 1 ? {} : { backgroundColor: "#6C5EFA" }
            ]}
            disabled={!selectedId}
            onPress={handleNextQuestion}
          >
            <AppText style={styles.nextButtonText}>
              {currentIndex < mockQuestions.length - 1
                ? 'NEXT QUESTION'
                : 'SUBMIT'}
            </AppText>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  screenBody: {
    flex: 1,
    paddingBottom: TAB_BAR_HEIGHT,
  },

  questionNumber: {
    color:COLORS.red,
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 4,
  },
  questionText: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  optionsContainer: {
    marginTop: 8,
    gap: 10,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  optionRowSelected: {
    borderWidth: 0,
    borderColor: "none",
    backgroundColor: '#10B981',
  },
  optionCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    backgroundColor: '#FFFFFF',
  },
    optionCircleSelected: {
    borderColor: '#FFFFFF',
    backgroundColor:"#10B981"
    },
  optionCircleText: {
    fontWeight: '700',
    color: '#111827',
  },
    optionCircleTextSelected: {
    color: '#FFFFFF',
    },

  optionText: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },

    optionTextSelected: {
    color: '#FFFFFF',
    },
  footer: {
    paddingHorizontal: 50,
    paddingBottom: 8,
    paddingTop: 4,
    backgroundColor: COLORS.milky,
  },
  nextButton: {
    backgroundColor: '#BFC3FF',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#111827',
    fontWeight: '700',
    fontSize: 14,
  },
});

export default Index;
