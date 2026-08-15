import CommunityNavbar from '@/components/community/CommunityNavBar';
import TrendPostCard from '@/components/community/TrendPostCard';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useAuth } from '@/hooks/ctx';
import { useAddComment, usePost, usePostComments } from '@/hooks/usePost';
import { TopTab } from '@/types/screen';
import * as Burnt from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';

const PostDetailScreen = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const [commentText, setCommentText] = useState('');
  const [activeTab, setActiveTab] = useState<TopTab>('trends');

  const { data: post, isLoading: postLoading } = usePost(id as string);
  const {
    data: commentsPages,
    isLoading: commentsLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = usePostComments(id as string);
  const comments = commentsPages?.pages?.flatMap(p => p.data || []) || [];
  const addCommentMutation = useAddComment();

  const handleSend = () => {
    if (!commentText.trim()) return;
    addCommentMutation.mutate({ postId: id as string, content: commentText }, {
      onSuccess: () => setCommentText('')
    });
  };

  React.useEffect(() => {
    if (!postLoading && !post) {
      Burnt.toast({ title: 'Error', message: 'Failed to load post', preset: 'error', duration: 3 });
    }
  }, [postLoading, post]);

  const handleTabChange = (tab: TopTab) => {
    setActiveTab(tab);
    if (tab !== 'trends') {
      router.push('/community');
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>

      <CommunityNavbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenMenu={() => router.back()}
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
              username={post.author?.username || 'User'}
              handle={post.author?.university || 'User'}
              profileImg={post.author?.profileImage ? { uri: post.author.profileImage } : require('@/assets/images/Avatar.png')}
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
                          <Image source={comment.author?.profileImage ? { uri: comment.author.profileImage } : require('@/assets/images/Avatar.png')} style={styles.commentAvatar} />
                          <View>
                            <AppText style={styles.commentUsername}>{comment.author?.username || 'User'}</AppText>
                            <AppText style={styles.commentHandle}>@{comment.author?.university || 'User'}</AppText>
                          </View>
                        </View>
                        <Ionicons name="ellipsis-horizontal" size={16} color={COLORS.greyDark} />
                      </View>
                      <AppText style={styles.commentText}>{comment.content}</AppText>
                    </View>
                  </View>
                ))
              )}

              {isFetchingNextPage && (
                <ActivityIndicator size="small" color={COLORS.primary} style={{ marginVertical: 10 }} />
              )}

              {/* Add comment input bubble */}
              <View style={[styles.commentRow, { marginBottom: 0, alignItems: 'center' }]}>
                <View style={styles.endCircle} />
                <View style={[styles.commentDot, { marginTop: 0, width: 20 }]} />
                <View style={styles.commentInputBubble}>
                  <Image source={user?.profileImage ? { uri: user.profileImage } : require('@/assets/images/Avatar.png')} style={styles.commentAvatar} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Add your comment"
                    placeholderTextColor={COLORS.greyDark}
                    value={commentText}
                    onChangeText={setCommentText}
                    onSubmitEditing={handleSend}
                    returnKeyType="send"
                  />
                  <TouchableOpacity onPress={handleSend}>
                    {commentText.trim().length > 0 ? (
                      <Ionicons name="send" size={20} color={COLORS.primary} />
                    ) : (
                      <Ionicons name="ellipsis-horizontal" size={16} color={COLORS.greyDark} />
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </KeyboardAwareScrollView>

          {/* Floating Action Button */}
          <TouchableOpacity style={styles.fab} onPress={() => router.push('/community/create-trend')}>
            <Ionicons name="add" size={32} color={COLORS.primary} />
          </TouchableOpacity>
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
});

export default PostDetailScreen;
