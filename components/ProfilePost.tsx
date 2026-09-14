import { Post } from '@/types/screen';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, FlatList, Image, StyleSheet, TouchableOpacity, View, Share } from 'react-native';
import AppText from '@/components/ui/AppText';
import { useLikePost, useDeletePost, useUpdatePost, useReportPost } from '@/hooks/usePost';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'expo-router';
import EditPostModal from './community/EditPostModal';
import ReportPostModal from './community/ReportPostModal';

import Avatar from '@/components/ui/Avatar';

type Props = { posts: any[]; };

const ProfilePosts: React.FC<Props> = ({ posts }) => {
  const [likedPosts, setLikedPosts] = useState<{[key: string]: boolean}>({});
  const { mutate: likePost } = useLikePost();
  const router = useRouter();
  const { user } = useAuthStore();
  const deletePostMutation = useDeletePost();
  const updatePostMutation = useUpdatePost();
  const reportPostMutation = useReportPost();

  const [activePost, setActivePost] = useState<any>(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [reportModalVisible, setReportModalVisible] = useState(false);

  const handleLike = (postId: string, defaultLiked: boolean = false) => {
    setLikedPosts(prev => ({
      ...prev,
      [postId]: prev[postId] !== undefined ? !prev[postId] : !defaultLiked
    }));
    likePost(postId);
  };

  const handleComment = (postId: string) => {
    router.navigate(`/community/post/${postId}` as any);
  };

  const handleShare = async (postId: string) => {
    try {
      await Share.share({
        message: `Check out this post on Gressio! https://gressio.com/post/${postId}`,
      });
    } catch (error) {
      console.log('Error sharing', error);
    }
  };

  const handleOptions = (post: any) => {
    setActivePost(post);
    const isAuthor = user?.username === post.username || user?.id === post.authorId;
    if (isAuthor) {
      Alert.alert('Post Options', 'Manage your post', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Edit Post',
          onPress: () => {
            setActivePost(post);
            setEditModalVisible(true);
          },
        },
        {
          text: 'Delete Post',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Delete Post', 'Are you sure you want to delete this post?', [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Delete',
                style: 'destructive',
                onPress: () => deletePostMutation.mutate(post.id),
              },
            ]);
          },
        },
      ]);
    } else {
      Alert.alert('Post Options', '', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Report Post',
          style: 'destructive',
          onPress: () => {
            setActivePost(post);
            setReportModalVisible(true);
          },
        },
      ]);
    }
  };

  return (
    <>
      {posts.map((post) => {
        const isLiked = likedPosts[post.id] ?? post.isLiked;
        const likeAdjustment = (isLiked ? 1 : 0) - (post.isLiked ? 1 : 0);
        const currentLikeCount = Math.max(0, (post.likeCount || 0) + likeAdjustment);
        
        return (
          <TouchableOpacity 
            style={styles.postContainer} 
            key={post.id}
            activeOpacity={0.9}
            onPress={() => router.navigate(`/community/post/${post.id}` as any)}
          >
            {/* Top Row */}
            <View style={styles.postTopRow}>
              <Avatar source={post.profileImg} size={34} />
              <View style={{ marginLeft: 6 }}>
                <AppText style={styles.username}>{post.username}</AppText>
                <AppText style={styles.handle}>{post.handle}</AppText>
              </View>
              <View style={{ flex: 1 }} />
              {/* More icon */}
              <TouchableOpacity
                onPress={() => handleOptions(post)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="ellipsis-vertical" size={20} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
            {/* Post Text */}
            <AppText style={styles.text}>{post.text}</AppText>
            {/* Images Scroll */}
            {post.images && post.images.length > 0 && (
              <FlatList
                horizontal
                data={post.images}
                keyExtractor={(_, idx) => idx.toString()}
                showsHorizontalScrollIndicator={false}
                style={styles.imagesScroll}
                renderItem={({ item }) => (
                  <Image source={item} style={styles.image} />
                )}
              />
            )}
            {/* Footer Row */}
            <View style={styles.postFooter}>
              <TouchableOpacity style={styles.footerIcon} onPress={() => handleLike(post.id, post.isLiked)}>
                <Ionicons
                  name={isLiked ? "heart" : "heart-outline"}
                  size={22}
                  color={isLiked ? "#e2295b" : COLORS.grey}
                />
                <AppText style={styles.footerText}>{currentLikeCount > 0 ? currentLikeCount : 'Like'}</AppText>
              </TouchableOpacity>
              <TouchableOpacity style={styles.footerIcon} onPress={() => handleComment(post.id)}>
                <Ionicons name="chatbubble-outline" size={22} color={COLORS.grey} />
                <AppText style={styles.footerText}>{post.commentCount > 0 ? post.commentCount : 'Comment'}</AppText>
              </TouchableOpacity>
              <TouchableOpacity style={styles.footerIcon} onPress={() => handleShare(post.id)}>
                <Ionicons name="share-social-outline" size={22} color={COLORS.grey} />
                <AppText style={styles.footerText}>{post.shareCount > 0 ? post.shareCount : 'Share'}</AppText>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        );
      })}

      {activePost && (
        <EditPostModal
          visible={editModalVisible}
          initialText={activePost.text || ''}
          onClose={() => {
            setEditModalVisible(false);
            setActivePost(null);
          }}
          onSave={async (newText) => {
            await updatePostMutation.mutateAsync({
              postId: activePost.id,
              payload: { description: newText },
            });
            activePost.text = newText;
          }}
        />
      )}

      {activePost && (
        <ReportPostModal
          visible={reportModalVisible}
          onClose={() => {
            setReportModalVisible(false);
            setActivePost(null);
          }}
          onSubmit={async (reason, details) => {
            await reportPostMutation.mutateAsync({
              postId: activePost.id,
              payload: { reason, details },
            });
          }}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  postContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    marginHorizontal: 12,
    marginTop: 8,
    paddingHorizontal: 13,
    paddingVertical: 10,
    shadowColor: "#000", shadowOpacity: 0.03, shadowRadius: 3, elevation: 2,
  },
  postTopRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 3 },
  avatar: { width: 34, height: 34, borderRadius: 17 },
  username: { fontWeight: "700", color: COLORS.primary, fontSize: 15, marginBottom: 1 },
  handle: { color: COLORS.grey, fontSize: 13 },
  text: { color: COLORS.primary, fontSize: 15, marginVertical: 5 },
  imagesScroll: { marginTop: 4, marginBottom: 7 },
  image: { width: 80, height: 80, borderRadius: 8, marginRight: 8 },
  postFooter: {
    flexDirection: 'row',
    backgroundColor: '#F3F3F7',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 7,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    marginHorizontal: -13,
    marginBottom: -10,
    marginTop: 2,
  },
  footerIcon: {
    flex: 1,
    alignItems: 'center',
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
  },
  footerText: {
    color: COLORS.grey,
    fontSize: 13,
    marginLeft: 3,
  },
});

export default ProfilePosts;
