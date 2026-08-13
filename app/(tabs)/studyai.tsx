import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import AppText from '@/components/ui/AppText';

const Index = () => {
  const router = useRouter();

  const handleAskAi = () => {
    console.log('ask AI');
  };

  const handleCloseAi = () => {
    router.back();
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        backgroundColor={"#000000E5"}
        right={
          <TouchableOpacity onPress={handleCloseAi}>
            <Ionicons name="close" size={22} color="red" />
          </TouchableOpacity>
        }
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <ScrollView
          style={{ backgroundColor: '#000000E5' }}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* STUDY HELPER AI panel */}
          <View style={styles.aiContainer}>
            <AppText style={styles.aiTitle}>STUDY{'\n'}HELPER AI</AppText>

            <View style={styles.aiInputRow}>
              <TextInput
                style={styles.aiInput}
                placeholder="Ask Anything"
                placeholderTextColor="#6B7280"
                onSubmitEditing={handleAskAi}
                returnKeyType="send"
              />
              <TouchableOpacity
                style={styles.aiSearchBtn}
                onPress={handleAskAi}
              >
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
  scrollContent: {
    flexGrow: 1, // fill screen
    justifyContent: 'center', // vertical center
    paddingHorizontal: 24,
    paddingVertical: 32,
  },

  aiContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  aiCloseBtn: {
    position: 'absolute',
    top: 0,
    right: 0,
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
