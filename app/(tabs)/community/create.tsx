import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useCreateCommunity } from '@/hooks/useCommunity';
import { useFileUpload } from '@/hooks/useFileUpload';
import * as Burnt from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';

const Index = () => {
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const [coverImageUrl, setCoverImageUrl] = useState<string | null>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  const { pickImage: pickCover, uploadFile: uploadCover, isUploading: isUploadingCover } = useFileUpload({ folderPath: 'COMMUNITY_COVERS', showSuccessToast: false });
  const { pickImage: pickLogo, uploadFile: uploadLogo, isUploading: isUploadingLogo } = useFileUpload({ folderPath: 'COMMUNITY_LOGOS', showSuccessToast: false });

  const { mutate: createCommunity, isPending: isCreating } = useCreateCommunity();

  const handlePickCover = async () => {
    const file = await pickCover([16, 9], true);
    if (!file) return;
    const url = await uploadCover(file.fileUri, file.fileName, file.fileExt, file.mimeType);
    if (url) setCoverImageUrl(url);
  };

  const handlePickLogo = async () => {
    const file = await pickLogo([1, 1], true);
    if (!file) return;
    const url = await uploadLogo(file.fileUri, file.fileName, file.fileExt, file.mimeType);
    if (url) setLogoUrl(url);
  };

  const handleCreate = () => {
    if (!name.trim()) {
      Burnt.toast({ title: 'Error', message: 'Community name is required', preset: 'error', duration: 3 });
      return;
    }
    if (!coverImageUrl) {
      Burnt.toast({ title: 'Error', message: 'Please upload a cover image', preset: 'error', duration: 3 });
      return;
    }
    if (!logoUrl) {
      Burnt.toast({ title: 'Error', message: 'Please upload a logo/avatar', preset: 'error', duration: 3 });
      return;
    }

    createCommunity(
      { name, description, coverImage: coverImageUrl, avatarUrl: logoUrl, isChannel: false },
      {
        onSuccess: () => {
          Burnt.toast({ title: 'Success', message: 'Community created!', preset: 'done', duration: 3 });
          router.back();
        },
        onError: (err: any) => {
          Burnt.toast({ title: 'Error', message: err?.response?.data?.message || err?.message || 'Failed to create community', preset: 'error', duration: 3 });
        }
      }
    );
  };

  const isLoading = isCreating || isUploadingCover || isUploadingLogo;

  return (
    <ScreenWrapper bg={COLORS.background}>
      <Spinner visible={isLoading} color={COLORS.primary} />

      {/* Header */}
      <AppHeader
        title="Create Community"
        isGradient={true}
      />

      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bottomOffset={20}
      >
        {/* Cover Image */}
        <TouchableOpacity style={styles.coverPicker} onPress={handlePickCover} activeOpacity={0.8}>
          {coverImageUrl ? (
            <Image source={{ uri: coverImageUrl }} style={styles.coverImage} />
          ) : (
            <View style={styles.coverPlaceholder}>
              <Ionicons name="image-outline" size={40} color={COLORS.greyDark} />
              <AppText style={styles.pickerText}>Add Cover Image</AppText>
            </View>
          )}
        </TouchableOpacity>

        {/* Logo Image */}
        <View style={styles.logoContainer}>
          <TouchableOpacity style={styles.logoPicker} onPress={handlePickLogo} activeOpacity={0.8}>
            {logoUrl ? (
              <Image source={{ uri: logoUrl }} style={styles.logoImage} />
            ) : (
              <View style={styles.logoPlaceholder}>
                <Ionicons name="camera-outline" size={28} color={COLORS.greyDark} />
              </View>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.formContainer}>
          <AppText style={styles.label}>Community Name</AppText>
          <CustomInput
            placeholder="e.g. Chess Club"
            value={name}
            onChangeText={setName}
            maxLength={50}
          />

          <AppText style={styles.label}>Description</AppText>
          <CustomInput
            placeholder="What is this community about?"
            value={description}
            onChangeText={setDescription}
            multiline
            style={styles.textArea}
          />

          <TouchableOpacity
            style={[styles.createBtn, (!name.trim() || isLoading) && { opacity: 0.5 }]}
            onPress={handleCreate}
            disabled={!name.trim() || isLoading}
          >
            <AppText style={styles.createBtnText}>Create Community</AppText>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView >
    </ScreenWrapper >
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 80,
  },
  coverPicker: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: COLORS.greyLight,
  },
  coverImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  coverPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: -50,
    marginBottom: 20,
    zIndex: 10,
  },
  logoPicker: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#fff',
    borderWidth: 4,
    borderColor: COLORS.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logoImage: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
    resizeMode: 'cover',
  },
  logoPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
    backgroundColor: COLORS.greyLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerText: {
    marginTop: 8,
    color: COLORS.greyDark,
    fontSize: 14,
  },
  formContainer: {
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 14,
    color: COLORS.primary,
    marginBottom: 8,
    marginTop: 15,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  createBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  createBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: FONTS.opensan,
  },
});

export default Index;
