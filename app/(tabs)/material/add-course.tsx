import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { useAuthStore } from '@/store/auth';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

const Index = () => {
  const { user } = useAuthStore();
  const [agreed, setAgreed] = useState(false);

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

      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 0, paddingBottom: 100 }}
        bottomOffset={62}
        keyboardShouldPersistTaps="handled"
      >
        {/* Hero Banner with Image */}
        <View style={[styles.heroBanner, { backgroundColor: COLORS.darkPurple, overflow: 'hidden' }]}>
          <View style={styles.heroOverlay}>
            <View style={styles.levelBadge}>
              <AppText style={styles.levelBadgeText}>100L</AppText>
            </View>
            <AppText style={styles.deptCode}>MICROBIOLOGY DEPT.</AppText>
            <AppText style={styles.thanksText}>THANK YOU FOR YOUR SUPPORT</AppText>
          </View>
        </View>

        {/* Custom Tabs */}
        <View style={styles.tabsContainer}>
          {/* Active Tab Wrapper */}
          <View style={{ flex: 1, backgroundColor: COLORS.darkPurple }}>
            <View style={[styles.tab, styles.activeTab]}>
              <AppText style={[styles.tabText, styles.activeTabText]}>
                ADD A COURSE
              </AppText>
            </View>
          </View>

          {/* Inactive Tab Wrapper */}
          <View style={{ flex: 1, backgroundColor: COLORS.milky }}>
            <View style={[styles.tab, { backgroundColor: COLORS.darkPurple, borderBottomLeftRadius: 16 }]}>
              <AppText style={styles.tabText}>
                SUGGEST A COURSE
              </AppText>
            </View>
          </View>
        </View>

        {/* Form Container */}
        <View style={styles.formContainer}>
          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
              <AppText style={styles.label}>COURSE CODE</AppText>
              <CustomInput />
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <AppText style={styles.label}>LEVEL</AppText>
              <CustomInput />
            </View>
          </View>

          <View style={[styles.inputGroup, { width: '48%' }]}>
            <AppText style={styles.label}>CREDIT UNIT</AppText>
            <CustomInput />
          </View>

          <View style={styles.inputGroup}>
            <AppText style={styles.label}>COURSE TITLE</AppText>
            <CustomInput />
          </View>

          <View style={styles.inputGroup}>
            <AppText style={styles.label}>TOPIC</AppText>
            <CustomInput />
          </View>

          <View style={styles.inputGroup}>
            <AppText style={styles.label}>UPLOAD LECTURE FILE</AppText>
            <TouchableOpacity style={styles.uploadArea}>
              <AppText style={styles.uploadText}>ADD FILE</AppText>
              <AppText style={styles.uploadFormat}>FORMAT: PDF / DOC / IMG</AppText>
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <AppText style={styles.label}>UPLOAD VIDEO FILE / LINK</AppText>
            <TouchableOpacity style={[styles.uploadArea, { paddingVertical: 14 }]}>
              <AppText style={styles.uploadText}>UPLOAD VIDEO</AppText>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.uploadArea, { paddingVertical: 14, marginTop: 10 }]}>
              <AppText style={styles.uploadText}>UPLOAD VIDEO LINK</AppText>
            </TouchableOpacity>
          </View>

          {/* Checkbox */}
          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() => setAgreed(!agreed)}
            >
              {agreed && <Ionicons name="checkmark" size={16} color="#000" />}
            </TouchableOpacity>
            <AppText style={styles.checkboxText}>
              I ACKNOWLEDGE THE I OWN THE RIGHT TO THIS VIDEO
            </AppText>
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitBtn}>
            <AppText style={styles.submitBtnText}>SUBMIT FOR REVIEW</AppText>
          </TouchableOpacity>
          <AppText style={styles.reviewNote}>
            USUALLY TAKES UPTO 24HRS FOR REVIEW
          </AppText>
        </View>
      </KeyboardAwareScrollView>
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
  deptCode: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 26,
  },
  thanksText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 4,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  activeTab: {
    backgroundColor: COLORS.milky,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  tabText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  activeTabText: {
    color: COLORS.black,
  },
  formContainer: {
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputGroup: {
    marginBottom: 0,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 6,
  },
  uploadArea: {
    backgroundColor: COLORS.white,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    marginBottom: 16,
  },
  uploadText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: COLORS.black,
  },
  uploadFormat: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.black,
    marginTop: 4,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: COLORS.black,
    backgroundColor: COLORS.white,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxText: {
    color: COLORS.orangeAccent,
    fontSize: 10,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  submitBtn: {
    backgroundColor: COLORS.darkPurple,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  reviewNote: {
    textAlign: 'center',
    color: COLORS.orangeAccent,
    fontSize: 10,
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginTop: 10,
  },
});

export default Index;
