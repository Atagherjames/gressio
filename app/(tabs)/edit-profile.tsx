import { updateProfileRequest } from '@/api/routes/user';
import Camera from '@/assets/images/icons/camera.svg';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useFileUpload } from '@/hooks/useFileUpload';
import { useAuthStore } from '@/store/auth';
import { useTabStore } from '@/store/tabStore';
import { useToastStore } from '@/store/toastStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';

const TAB_BAR_HEIGHT = 90;
const AVATAR_SIZE = 96;
const EDIT_SIZE = 32;

const Index: React.FC = () => {
  const router = useRouter();
  const { activeTab: storeActiveTab } = useTabStore();
  const { user, setUser } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const { pickImage, uploadFile, isUploading } = useFileUpload({ folderPath: 'PROFILE', showSuccessToast: false });

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [bio, setBio] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [gender, setGender] = useState('');
  const [school, setSchool] = useState('');
  const [courseOfStudy, setCourseOfStudy] = useState('');
  const [profileImage, setProfileImage] = useState(user?.profileImage || '');

  useEffect(() => {
    if (user) {
      setFirstName(prev => prev || user.firstName || user.username || '');
      setLastName(prev => prev || user.lastName || '');
      setBio(prev => prev || user.bio || '');
      setPhoneNumber(prev => prev || user.phoneNumber || '');
      setEmailAddress(prev => prev || user.email || user.identifier || '');
      setGender(prev => prev || user.gender || '');
      setSchool(prev => prev || user.university || '');
      setCourseOfStudy(prev => prev || user.courseOfStudy || '');
      setProfileImage(prev => prev || user.profileImage || '');
    }
  }, [user?.id]);

  const handlePickImage = async () => {
    const picked = await pickImage([1, 1], true);
    if (picked) {
      setProfileImage(picked.fileUri);
      const uploadedUrl = await uploadFile(
        picked.fileUri,
        picked.fileName,
        picked.fileExt,
        picked.mimeType
      );
      if (uploadedUrl) {
        setProfileImage(uploadedUrl);
      }
    }
  };

  const goBack = () => {
    if (storeActiveTab === 'index') {
      router.navigate('/');
    } else {
      router.navigate(`/(tabs)/${storeActiveTab}` as any);
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const updatedUser = await updateProfileRequest({
        firstName,
        lastName,
        bio,
        phoneNumber,
        gender,
        university: school,
        courseOfStudy,
        profileImage,
      });

      if (user && setUser) {
        setUser({
          ...user,
          ...updatedUser,
          firstName,
          lastName,
          bio,
          phoneNumber,
          gender,
          university: school,
          courseOfStudy,
          profileImage,
        });
      }
      setLoading(false);
      useToastStore.getState().showToast({
        title: "Success",
        message: "Profile updated successfully!",
        preset: "done",
        duration: 3,
      });
      goBack();
    } catch (err: any) {
      setLoading(false);
      useToastStore.getState().showToast({
        title: "Error",
        message: err?.response?.data?.message || err.message || "Failed to update profile",
        preset: "error",
        duration: 4,
      });
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner visible={loading || isUploading} color={COLORS.primary} />
      {/* Top bar */}
      <AppHeader
        title="EDIT PROFILE"
        isGradient={true}
        left={
          <TouchableOpacity onPress={goBack}>
            <Ionicons name="arrow-back" size={22} color={COLORS.white} />
          </TouchableOpacity>
        }
      />

      <KeyboardAwareScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT, paddingTop: 60 }}
        showsVerticalScrollIndicator={false}
        bottomOffset={20}
      >
        {/* Avatar Section */}
        <View style={styles.header}>
          <View style={styles.avatarWrapper}>
            <TouchableOpacity activeOpacity={0.8} onPress={handlePickImage} style={styles.avatarContainer}>
              {profileImage ? (
                <Image
                  source={{ uri: profileImage }}
                  style={styles.avatar}
                />
              ) : (
                <View style={[styles.avatar, styles.avatarPlaceholder]}>
                  <Ionicons name="person" size={50} color={COLORS.white} />
                </View>
              )}
              <View style={styles.avatarEditBtn}>
                <Camera height={16} width={16} fill={COLORS.white} />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Card content */}
        <View style={styles.card}>
          {/* PERSONAL INFORMATION */}
          <AppText style={styles.sectionLabel}>PERSONAL INFORMATION</AppText>

          <CustomInput placeholder="First Name" value={firstName} onChangeText={setFirstName} />
          <CustomInput placeholder="Last Name" value={lastName} onChangeText={setLastName} />
          <CustomInput placeholder="Bio (Tell us about yourself...)" value={bio} onChangeText={setBio} maxLength={120} />

          <CustomInput placeholder="Phone Number" value={phoneNumber} onChangeText={setPhoneNumber} keyboardType="phone-pad" />
          <CustomInput placeholder="Email Address" value={emailAddress} onChangeText={setEmailAddress} keyboardType="email-address" />
          <CustomInput placeholder="Gender" value={gender} onChangeText={setGender} />

          {/* SCHOOL INFORMATION */}
          <AppText style={[styles.sectionLabel, { marginTop: 20 }]}>
            SCHOOL INFORMATION
          </AppText>

          <CustomInput placeholder="School" value={school} onChangeText={setSchool} />
          <CustomInput placeholder="Course of Study" value={courseOfStudy} onChangeText={setCourseOfStudy} />

          {/* Save button */}
          <TouchableOpacity style={styles.saveBtn} activeOpacity={0.8} onPress={handleSave}>
            <AppText style={styles.saveBtnText}>SAVE</AppText>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  scroll: {
    backgroundColor: COLORS.milky,
  },
  header: {
    paddingTop: 16,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  avatarWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarContainer: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    position: 'relative',
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  avatarPlaceholder: {
    backgroundColor: '#312E3F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEditBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: EDIT_SIZE,
    height: EDIT_SIZE,
    borderRadius: EDIT_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    marginHorizontal: 5,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 32,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 12,
    fontFamily: FONTS.opensan,
    letterSpacing: 0.5,
  },
  saveBtn: {
    marginTop: 24,
    backgroundColor: '#BFC3FF',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    color: '#000000',
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 0.5,
    fontFamily: FONTS.opensan,
  },
});

export default Index;
