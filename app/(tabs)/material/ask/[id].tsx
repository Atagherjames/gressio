import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { COURSE_VIDEOS } from '@/constants/mockData';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import CourseMedia from '@/components/CourseMedia';
import StudyAILarge from '@/components/icons/StudyAILarge';

const TAB_BAR_HEIGHT = 90;


const Index = () => {
  const { id } = useLocalSearchParams();
  const localMockVideo = COURSE_VIDEOS.find(v => v.id.toString() === id);
  const router = useRouter();

  const handleSearchPress = () => {
    console.log('search pressed');
  };

  const handleStepPress = (stepLabel: string) => {
    console.log('step pressed:', stepLabel);
  };

  const handleAskAi = () => {
    console.log('ask AI');
  };

  const handleCloseAi = () => {
    router.back();
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        backgroundColor={COLORS.milky}
      />

      {/* Title section under header */}
      <View style={styles.titleBar}>
        <AppText style={styles.titleText}>Title:   {localMockVideo?.title || 'Discover the World of Science'}</AppText>
      </View>

      <KeyboardAwareScrollView
        style={{ flex: 1, backgroundColor: COLORS.blackE5 }}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: TAB_BAR_HEIGHT }}
        bottomOffset={20}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Hero / video preview area */}
        <View style={styles.heroContainer}>
          {localMockVideo ? (
            <CourseMedia
              fullWidth={true}
              videoUrl={localMockVideo.source}
            />
          ) : (
            <View style={{ width: '100%', height: 280, backgroundColor: COLORS.pureBlack }} />
          )}
        </View>

        {/* Stepper row 
          <View
            style={{ marginTop: 12, backgroundColor: COLORS.white, padding: 5 }}
          >
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.stepperScrollContent}
            >
              {steps.map((step, index) => {
                const isActive = index === 0;
                const isLast = index === steps.length - 1;

                return (
                  <View key={step.label} style={styles.stepItem}>
                    <View style={styles.stepRow}>
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => handleStepPress(step.label)}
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
                          {step.label}
                        </AppText>
                      </TouchableOpacity>

                      {!isLast && <View style={styles.stepConnector} />}
                    </View>

                    <AppText
                      style={[styles.stepTime, isLast && { marginLeft: 0 }]}
                    >
                      {step.time}
                    </AppText>
                  </View>
                );
              })}
            </ScrollView>
          </View>
          */}

        {/* STUDY HELPER AI panel */}
        <View style={styles.aiContainer}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <StudyAILarge width={42} height={37} />
            </View>
            <TouchableOpacity onPress={handleCloseAi}>
              <Ionicons name="close-circle" size={20} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          <View style={{ alignItems: 'center', marginTop: 80, marginBottom: 50 }}>
            <StudyAILarge />
            <AppText style={styles.aiHelperText}>
              Assignment Helper AI can make mistakes. Check important info.
            </AppText>
          </View>

          <View style={styles.aiInputRow}>
            <TextInput
              style={styles.aiInput}
              placeholder="Ask Anything"
              placeholderTextColor={COLORS.grey}
              onSubmitEditing={handleAskAi}
              returnKeyType="send"
            />
            <TouchableOpacity onPress={handleAskAi}>
              <Ionicons name="send" size={22} color={COLORS.darkPurple} />
            </TouchableOpacity>
          </View>

          <AppText style={[styles.aiHelperText, { marginTop: 20 }]}>
            Assignment Helper AI can make mistakes. Check important info.
          </AppText>
        </View>
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  titleBar: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: COLORS.darkPurple,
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
    backgroundColor: COLORS.pureBlack,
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
    color: COLORS.greyDark,
    marginLeft: -34,
  },

  aiContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 32,
    backgroundColor: COLORS.aiBackground,
  },
  aiTitle: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '800',
    marginTop: 10,
    marginBottom: 20,
  },
  aiInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  aiInput: {
    flex: 1,
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
    paddingVertical: 6,
  },
  aiHelperText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.grey,
    textAlign: 'center',
  },
});

export default Index;
