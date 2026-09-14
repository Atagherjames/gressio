import CommunityNavbar from '@/components/community/CommunityNavBar';
import TrendPostCard from '@/components/community/TrendPostCard';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import Avatar from '@/components/ui/Avatar';
import COLORS from '@/constants/colors';
import { useAuth } from '@/hooks/ctx';
import { useFileUpload } from '@/hooks/useFileUpload';
import { useAddComment, useDeleteComment, usePost, usePostComments } from '@/hooks/usePost';
import { TopTab } from '@/types/screen';
import * as Burnt from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, Modal, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';

const Index = () => {
  const { id, communityId } = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const [commentText, setCommentText] = useState('');
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);
  const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);

  const { pickImage, uploadFile, isUploading } = useFileUpload({ showSuccessToast: false });

  const { data: post, isLoading: postLoading, error: postError } = usePost(id as string);


  const [activeTab, setActiveTab] = useState<TopTab>(communityId ? 'community' : 'trends');

  React.useEffect(() => {
    if (post?.communityId || communityId) {
      setActiveTab('community');
    }
  }, [post?.communityId, communityId]);

  const {
    data: commentsPages,
    isLoading: commentsLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = usePostComments(id as string);
  const comments = commentsPages?.pages?.flatMap((p: any) => p?.data || p || []) || [];
  const addCommentMutation = useAddComment();
  const deleteCommentMutation = useDeleteComment();

  const handleSend = () => {
    if (!commentText.trim() && !selectedImageUrl) return;
    addCommentMutation.mutate({ postId: id as string, content: commentText, mediaUrl: selectedImageUrl || undefined }, {
      onSuccess: () => {
        setCommentText('');
        setSelectedImageUrl(null);
      }
    });
  };

  const handleCommentDelete = (commentId: string) => {
    Alert.alert('Delete Comment', 'Are you sure you want to delete this comment?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteCommentMutation.mutate({ postId: id as string, commentId });
        },
      },
    ]);
  };

  const handlePickImage = async () => {
    const file = await pickImage([4, 3], false);
    if (!file) return;
    const url = await uploadFile(file.fileUri, file.fileName, file.fileExt, file.mimeType);
    if (url) setSelectedImageUrl(url);
  };

  React.useEffect(() => {
    if (!postLoading && !post) {
      Burnt.toast({ title: 'Error', message: 'Failed to load post', preset: 'error', duration: 3 });
    }
  }, [postLoading, post]);

  const handleTabChange = (tab: TopTab) => {
    setActiveTab(tab);
    if (tab !== 'trends') {
      router.navigate('/community');
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>

      <CommunityNavbar
        isNested={true}
        title="Post"
      />
      {postLoading ? (
        <Spinner visible={true} color={COLORS.primary} />
      ) : !post ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <AppText>Post not found</AppText>
        </View>
      ) : (
        <>
          <Spinner visible={addCommentMutation.isPending} color={COLORS.primary} />


          <KeyboardAwareScrollView
            bottomOffset={20}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            onScroll={({ nativeEvent }: any) => {
              const paddingToBottom = 50;
              const isCloseToBottom = nativeEvent.layoutMeasurement.height + nativeEvent.contentOffset.y >= nativeEvent.contentSize.height - paddingToBottom;
              if (isCloseToBottom && hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
              }
            }}
            scrollEventThrottle={400}
          >
            <TrendPostCard
              id={post.id}
              name={
                post.author
                  ? `${post.author.firstName ?? ''} ${post.author.lastName ?? ''}`.trim() || post.author.username
                  : 'User'
              }
              username={post.author?.username || ''}
              profileImg={post.author?.profileImage || null}
              text={post.description || post.title}
              mediaUrls={post.mediaUrls || []}
              likeCount={post.likeCount}
              commentCount={post.commentCount || comments.length}
              shareCount={post.shareCount}
              isLiked={post.isLiked}
              disableNavigation={true}
            />

            <View style={styles.commentsSection}>
              <View style={styles.verticalLine} />

              {commentsLoading ? (
                <ActivityIndicator size="small" color={COLORS.primary} style={{ marginTop: 20 }} />
              ) : (
                comments.map((comment: any, index: number) => (
                  <View key={comment.id || comment._id || `comment-${index}`} style={styles.commentRow}>
                    <View style={styles.commentDot} />
                    <View style={styles.commentBubble}>
                      <View style={styles.commentHeader}>
                        <View style={styles.commentUserInfo}>
                          <Avatar uri={comment.author?.profileImage} size={32} style={styles.commentAvatar} />
                          <View>
                            <AppText style={styles.commentUsername}>{comment.author?.username || 'User'}</AppText>
                            <AppText style={styles.commentHandle}>@{comment.author?.university || 'User'}</AppText>
                          </View>
                        </View>
                        {user?.id === comment.author?.id && (
                          <TouchableOpacity onPress={() => handleCommentDelete(comment.id || comment._id)}>
                            <Ionicons name="ellipsis-horizontal" size={16} color={COLORS.greyDark} />
                          </TouchableOpacity>
                        )}
                      </View>
                      <AppText style={styles.commentText}>{comment.content}</AppText>
                      {comment.mediaUrl ? (
                        <TouchableOpacity activeOpacity={0.8} onPress={() => setFullScreenImage(comment.mediaUrl)}>
                          <Image source={{ uri: comment.mediaUrl }} style={styles.commentImage} resizeMode="cover" />
                        </TouchableOpacity>
                      ) : null}
                    </View>
                  </View>
                ))
              )}

              {isFetchingNextPage && (
                <ActivityIndicator size="small" color={COLORS.primary} style={{ marginVertical: 10 }} />
              )}

              {/* Add comment input bubble */}
              <View style={[styles.commentRow, { marginBottom: 0, alignItems: 'flex-start' }]}>
                <View style={styles.endCircle} />
                <View style={[styles.commentDot, { marginTop: 14, width: 20 }]} />
                <View style={[styles.commentInputBubble, selectedImageUrl ? { flexDirection: 'column', alignItems: 'stretch' } : {}]}>
                  {selectedImageUrl && (
                    <View style={styles.previewImageContainer}>
                      <Image source={{ uri: selectedImageUrl }} style={styles.previewImage} />
                      <TouchableOpacity style={styles.removeImageBtn} onPress={() => setSelectedImageUrl(null)}>
                        <Ionicons name="close-circle" size={24} color={COLORS.red} />
                      </TouchableOpacity>
                    </View>
                  )}
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Avatar uri={user?.profileImage} size={32} style={styles.commentAvatar} />
                    <TextInput
                      style={styles.textInput}
                      placeholder="Add your comment"
                      placeholderTextColor={COLORS.greyDark}
                      value={commentText}
                      onChangeText={setCommentText}
                      onSubmitEditing={handleSend}
                      returnKeyType="send"
                    />
                    {isUploading ? (
                      <ActivityIndicator size="small" color={COLORS.primary} style={{ marginLeft: 8 }} />
                    ) : (
                      (commentText.trim().length > 0 || selectedImageUrl) ? (
                        <TouchableOpacity onPress={handleSend}>
                          <Ionicons name="send" size={20} color={COLORS.primary} />
                        </TouchableOpacity>
                      ) : (
                        <TouchableOpacity onPress={handlePickImage}>
                          <Ionicons name="ellipsis-horizontal" size={16} color={COLORS.greyDark} />
                        </TouchableOpacity>
                      )
                    )}
                  </View>
                </View>
              </View>
            </View>
          </KeyboardAwareScrollView>

          {/* Floating Action Button */}
          <TouchableOpacity style={styles.fab} onPress={() => router.navigate('/community/create-trend')}>
            <Ionicons name="add" size={32} color={COLORS.primary} />
          </TouchableOpacity>

          {/* Full Screen Image Viewer */}
          <Modal visible={!!fullScreenImage} transparent={true} animationType="fade" onRequestClose={() => setFullScreenImage(null)}>
            <View style={styles.modalContainer}>
              <TouchableOpacity style={styles.modalClose} onPress={() => setFullScreenImage(null)}>
                <Ionicons name="close" size={32} color={COLORS.white} />
              </TouchableOpacity>
              {fullScreenImage && (
                <Image source={{ uri: fullScreenImage }} style={styles.fullScreenImage} resizeMode="contain" />
              )}
            </View>
          </Modal>
        </>
      )}
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.milky,
  },
  scrollContent: {
    paddingBottom: 80,
  },
  commentsSection: {
    paddingRight: 16,
    paddingTop: 16,
    position: 'relative',
  },
  verticalLine: {
    position: 'absolute',
    left: 36,
    top: -16,
    bottom: 24,
    width: 2,
    backgroundColor: COLORS.primary,
  },
  commentRow: {
    flexDirection: 'row',
    marginBottom: 24,
    paddingLeft: 36,
    alignItems: 'flex-start',
    position: 'relative',
  },
  commentDot: {
    width: 24,
    height: 2,
    backgroundColor: COLORS.primary,
    marginTop: 20,
  },
  endCircle: {
    position: 'absolute',
    left: 30,
    top: '50%',
    marginTop: -7,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.primary,
  },
  commentBubble: {
    flex: 1,
    backgroundColor: COLORS.blueLightest,
    borderRadius: 16,
    padding: 12,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  commentUserInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  commentAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 8,
  },
  commentUsername: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: COLORS.primary,
  },
  commentHandle: {
    fontSize: 11,
    color: COLORS.greyDark,
  },
  commentText: {
    fontSize: 13,
    color: COLORS.primary,
    lineHeight: 18,
  },
  commentInputBubble: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blueLightest,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.primary,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 40,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.blueLightest,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  commentImage: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginTop: 8,
  },
  previewImageContainer: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  removeImageBtn: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalClose: {
    position: 'absolute',
    top: 60,
    right: 24,
    zIndex: 10,
    padding: 8,
  },
  fullScreenImage: {
    width: '100%',
    height: '80%',
  },
});

export default Index;
