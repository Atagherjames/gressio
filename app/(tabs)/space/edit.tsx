import Camera from '@/assets/images/icons/camera.svg';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { generateUploadUrl, updateProfileRequest, uploadImageToS3 } from '@/api/routes/user';
import { useAuthStore } from '@/store/auth';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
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
  const { user, setUser } = useAuthStore();
  const [loading, setLoading] = useState(false);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [gender, setGender] = useState('');
  const [school, setSchool] = useState('');
  const [courseOfStudy, setCourseOfStudy] = useState('');
  const [profileImage, setProfileImage] = useState('');

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || user.username || '');
      setLastName(user.lastName || '');
      setPhoneNumber(user.phoneNumber || '');
      setEmailAddress(user.email || user.identifier || '');
      setGender(user.gender || '');
      setSchool(user.university || '');
      setCourseOfStudy(user.courseOfStudy || '');
      setProfileImage(user.profileImage || '');
    }
  }, [user]);

  const handlePickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setLoading(true);
        try {
          const presignedRes = await generateUploadUrl({
            filename: asset.fileName || `profile_${Date.now()}.jpg`,
            fileExt: 'jpg',
            folderPath: 'PROFILE',
          });

          const uploadSuccess = await uploadImageToS3(
            presignedRes.uploadURL,
            asset.uri,
            'image/jpeg'
          );

          if (uploadSuccess && presignedRes.fileUrl) {
            setProfileImage(presignedRes.fileUrl);
          } else {
            setProfileImage(asset.uri);
          }
        } catch (uploadErr) {
          console.error('[S3 Upload Error]', uploadErr);
          setProfileImage(asset.uri);
        } finally {
          setLoading(false);
        }
      }
    } catch (err) {
      console.error('[Image Picker Error]', err);
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const updatedUser = await updateProfileRequest({
        firstName,
        lastName,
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
          phoneNumber,
          gender,
          university: school,
          courseOfStudy,
          profileImage,
        });
      }
      setLoading(false);
      router.back();
    } catch (err) {
      console.error('[Save Profile Error]', err);
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner visible={loading} color={COLORS.primary} />
      {/* Top bar */}
      <AppHeader title="EDIT PROFILE" />

      <KeyboardAwareScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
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
                  <Ionicons name="person" size={50} color="#fff" />
                </View>
              )}
              <View style={styles.avatarEditBtn}>
                <Camera height={16} width={16} fill="#fff" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Card content */}
        <View style={styles.card}>
          {/* PERSONAL INFORMATION */}
          <Text style={styles.sectionLabel}>PERSONAL INFORMATION</Text>

          <CustomInput placeholder="First Name" value={firstName} onChangeText={setFirstName} />
          <CustomInput placeholder="Last Name" value={lastName} onChangeText={setLastName} />

          <CustomInput placeholder="Phone Number" value={phoneNumber} onChangeText={setPhoneNumber} keyboardType="phone-pad" />
          <CustomInput placeholder="Email Address" value={emailAddress} onChangeText={setEmailAddress} keyboardType="email-address" />
          <CustomInput placeholder="Gender" value={gender} onChangeText={setGender} />

          {/* SCHOOL INFORMATION */}
          <Text style={[styles.sectionLabel, { marginTop: 20 }]}>
            SCHOOL INFORMATION
          </Text>

          <CustomInput placeholder="School" value={school} onChangeText={setSchool} />
          <CustomInput placeholder="Course of Study" value={courseOfStudy} onChangeText={setCourseOfStudy} />

          {/* Save button */}
          <TouchableOpacity style={styles.saveBtn} activeOpacity={0.8} onPress={handleSave}>
            <Text style={styles.saveBtnText}>SAVE</Text>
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
    borderColor: '#fff',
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
    backgroundColor: '#6B4EFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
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
