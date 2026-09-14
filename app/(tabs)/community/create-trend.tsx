import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import Avatar from '@/components/ui/Avatar';
import COLORS from '@/constants/colors';
import { useFileUpload } from '@/hooks/useFileUpload';
import { useCreatePost } from '@/hooks/usePost';
import { useAuthStore } from '@/store/auth';
import { TopTab } from '@/types/screen';
import * as Burnt from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import { useQueryClient } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';

import CommunityNavbar from '@/components/community/CommunityNavBar';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';


// ─── Screen ───────────────────────────────────────────────────────────────────

const CreateTrendScreen = () => {
  const router = useRouter();
  const { user } = useAuthStore();
  const { communityId } = useLocalSearchParams<{ communityId?: string }>();

  const [bottomInput, setBottomInput] = useState('');
  const [pendingImageUrls, setPendingImageUrls] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<TopTab>(communityId ? 'community' : 'trends');
  const handleTabChange = (tab: TopTab) => {
    setActiveTab(tab);
    if (tab !== 'trends') {
      router.navigate('/community');
    }
  };

  const { mutate: createPost, isPending: isCreating } = useCreatePost();
  const queryClient = useQueryClient();
  const { pickImage, takePhoto, uploadFile, isUploading } = useFileUpload({
    folderPath: 'POSTS',
    showSuccessToast: false,
  });

  const username = user?.username
    ? `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() || user.username
    : 'You';

  const handle = user?.username ?? 'user';

  // ─── Image picking ──────────────────────────────────────────────────────────

  const handlePickImage = async () => {
    const file = await pickImage([4, 3], false);
    if (!file) return;
    const url = await uploadFile(file.fileUri, file.fileName, file.fileExt, file.mimeType);
    if (url) setPendingImageUrls((prev) => [...prev, url]);
  };

  const handleTakePhoto = async () => {
    const file = await takePhoto([4, 3], false);
    if (!file) return;
    const url = await uploadFile(file.fileUri, file.fileName, file.fileExt, file.mimeType);
    if (url) setPendingImageUrls((prev) => [...prev, url]);
  };

  // ─── Publish ────────────────────────────────────────────────────────────────

  const handlePublish = () => {
    const allText = bottomInput.trim();
    const allImages = pendingImageUrls;

    if (!allText && allImages.length === 0) {
      Burnt.toast({ title: 'Error', message: 'Post cannot be empty', preset: 'error', duration: 3 });
      return;
    }

    createPost(
      { type: 'POST', description: allText, mediaUrls: allImages, communityId },
      {
        onSuccess: () => {
          Burnt.toast({ title: 'Posted!', message: 'Your post is now public', preset: 'done', duration: 3 });
          queryClient.invalidateQueries({ queryKey: ['trendsFeed'] });
          if (communityId) queryClient.invalidateQueries({ queryKey: ['communityPosts', communityId] });
          router.back();
        },
      }
    );
  };

  const isLoading = isCreating || isUploading;

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <CommunityNavbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenMenu={() => router.back()}
      />
      <Spinner visible={isLoading} color={COLORS.primary} />

      <KeyboardAwareScrollView
        style={styles.container}
        contentContainerStyle={{ flexGrow: 1 }}
        bottomOffset={20}
        keyboardShouldPersistTaps="handled"
      >
        {/* ─── Preview area ───────────────────────────────────────── */}
        <View style={styles.mainComposeArea}>
          <View style={styles.userInfoRow}>
            <Avatar uri={user?.profileImage} size={40} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <AppText style={styles.username}>{username}</AppText>
              <AppText style={styles.handle}>@{handle}</AppText>
            </View>
          </View>
          <AppText style={styles.draftText}>{bottomInput}</AppText>

          {/* Pending image previews (not yet a draft) */}
          {pendingImageUrls.length > 0 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imagesContainer}>
              {pendingImageUrls.map((uri, idx) => (
                <View key={idx} style={{ position: 'relative', marginRight: 8 }}>
                  <Image source={{ uri }} style={styles.previewImage} />
                  <TouchableOpacity
                    style={styles.removeImageBtn}
                    onPress={() => setPendingImageUrls((prev) => prev.filter((_, i) => i !== idx))}
                  >
                    <Ionicons name="close-circle" size={20} color={COLORS.primary} />
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          )}
        </View>

        {/* ─── Bottom bar ───────────────────────────────────────────────── */}
        <View style={styles.bottomBar}>
          <View style={styles.bottomInputWrapper}>
            <TouchableOpacity style={styles.iconBtnInside} onPress={handlePickImage}>
              <Ionicons name="attach-outline" size={26} color={COLORS.primary} />
            </TouchableOpacity>

            <TextInput
              style={styles.bottomTextInput}
              placeholder="Write your message"
              placeholderTextColor={COLORS.greyDark}
              value={bottomInput}
              onChangeText={setBottomInput}
              multiline
            />

            <TouchableOpacity style={styles.iconBtnInside} onPress={handleTakePhoto}>
              <Ionicons name="camera-outline" size={26} color={COLORS.primary} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconBtnInside} onPress={handlePublish} disabled={isLoading}>
              {isLoading ? (
                <ActivityIndicator size="small" color={COLORS.blue} />
              ) : (
                <Ionicons name="send" size={26} color={COLORS.blue} />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  topComposeBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.milky,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  smallAvatar: { width: 36, height: 36, borderRadius: 18, marginRight: 12 },
  topInputPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.blue,
    borderRadius: 24,
    paddingHorizontal: 16,
    minHeight: 40,
    paddingVertical: 6,
  },
  topTextInput: { flex: 1, fontSize: 14, color: COLORS.primary, maxHeight: 100 },
  mainComposeArea: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 16,
    flex: 1,
    minHeight: 400,
  },
  emptyState: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  draftContainer: { marginBottom: 24, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  userInfoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  username: { fontFamily: 'Inter-Bold', fontSize: 14, color: COLORS.primary },
  handle: { fontSize: 12, color: COLORS.greyDark },
  moreIcon: { padding: 4 },
  draftText: { fontSize: 16, fontFamily: 'Inter-Bold', color: COLORS.primary, lineHeight: 24 },
  imagesContainer: { marginTop: 12 },
  previewImage: { width: 110, height: 110, borderRadius: 10 },
  removeImageBtn: { position: 'absolute', top: 4, right: 4 },
  bottomBar: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
  },
  iconBtn: { padding: 8 },
  iconBtnInside: { padding: 4, paddingBottom: 6 },
  bottomInputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#F3F4F6',
    borderRadius: 24,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minHeight: 44,
  },
  bottomTextInput: { flex: 1, fontSize: 16, color: COLORS.primary, maxHeight: 250, minHeight: 28, marginHorizontal: 8, paddingVertical: 8 },
});

export default CreateTrendScreen;
