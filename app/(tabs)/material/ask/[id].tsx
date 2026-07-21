import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { courses, steps } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AppText from '@/components/ui/AppText';

const TAB_BAR_HEIGHT = 90;


const Index = () => {
  const course = courses[0];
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
        right={
          <TouchableOpacity onPress={handleSearchPress}>
            <Ionicons name="search" size={22} color="red" />
          </TouchableOpacity>
        }
        backgroundColor={COLORS.milky}
      />

      {/* Title section under header */}
      <View style={styles.titleBar}>
        <AppText style={styles.titleText}>Title: {course.title}</AppText>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={80} 
      >
        <ScrollView
          style={{ backgroundColor: '#000000E5' }}
          contentContainerStyle={{
            paddingBottom: TAB_BAR_HEIGHT,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Hero / video preview area */}
          <View style={styles.heroContainer}>
            <Image
              source={course.image}
              style={styles.heroImage}
              resizeMode="cover"
            />
          </View>

          {/* Stepper row */}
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

          {/* STUDY HELPER AI panel */}
          <View style={styles.aiContainer}>
            <TouchableOpacity style={styles.aiCloseBtn} onPress={handleCloseAi}>
              <Ionicons name="close" size={20} color="#FFFFFF" />
            </TouchableOpacity>

            <AppText style={styles.aiTitle}>STUDY{'\n'}HELPER AI</AppText>

            <View style={styles.aiInputRow}>
              <TextInput
                style={styles.aiInput}
                placeholder="Ask Anything"
                placeholderTextColor="#6B7280"
                onSubmitEditing={handleAskAi}
                returnKeyType="send"
              />
              <TouchableOpacity style={styles.aiSearchBtn} onPress={handleAskAi}>
                <Ionicons name="search" size={18} color="#111827" />
              </TouchableOpacity>
            </View>

            <AppText style={styles.aiHelperText}>
              Assignment Helper AI can make mistakes. Check important info.
            </AppText>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    marginLeft: -34,
  },

  aiContainer: {
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 32,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    position: 'relative',
  },
  aiCloseBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 4,
  },
  aiTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  aiInputRow: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  aiInput: {
    flex: 1,
    color: '#111827',
    fontSize: 13,
    paddingVertical: 6,
  },
  aiSearchBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiHelperText: {
    marginTop: 8,
    fontSize: 10,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});

export default Index;
