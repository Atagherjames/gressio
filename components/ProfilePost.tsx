import { Post } from '@/types/screen';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, TouchableOpacity, View, Share } from 'react-native';
import AppText from '@/components/ui/AppText';
import { useLikePost } from '@/hooks/usePost';
import { useRouter } from 'expo-router';

import Avatar from '@/components/ui/Avatar';

type Props = { posts: any[]; };

const ProfilePosts: React.FC<Props> = ({ posts }) => {
  const [likedPosts, setLikedPosts] = useState<{[key: string]: boolean}>({});
  const { mutate: likePost } = useLikePost();
  const router = useRouter();

  const handleLike = (postId: string, defaultLiked: boolean = false) => {
    setLikedPosts(prev => ({
      ...prev,
      [postId]: prev[postId] !== undefined ? !prev[postId] : !defaultLiked
    }));
    likePost(postId);
  };

  const handleComment = (postId: string) => {
    router.push(`/community/post/${postId}` as any);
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
            onPress={() => router.push(`/community/post/${post.id}` as any)}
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
              <Ionicons name="ellipsis-vertical" size={20} color={COLORS.grey} />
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
