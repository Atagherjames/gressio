import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Post = { 
  id: string; 
  images?: any[]; // Array of image sources
  text: string;
  profileImg: any;
  username: string;
  handle: string;
};

type Props = { posts: Post[]; };

const ProfilePosts: React.FC<Props> = ({ posts }) => {
  // Like states per post (optional: use post.liked property in real app)
  const [likedPosts, setLikedPosts] = useState<{[key: string]: boolean}>({});

  const handleLike = (postId: string) => {
    setLikedPosts(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const handleComment = (postId: string) => {
    // open comment modal or navigation
  };

  const handleShare = (postId: string) => {
    // open share modal, show options
  };

  return (
    <>
      {posts.map((post) => (
        <View style={styles.postContainer} key={post.id}>
          {/* Top Row */}
          <View style={styles.postTopRow}>
            <Image source={post.profileImg} style={styles.avatar} />
            <View style={{ marginLeft: 6 }}>
              <Text style={styles.username}>{post.username}</Text>
              <Text style={styles.handle}>{post.handle}</Text>
            </View>
            <View style={{ flex: 1 }} />
            {/* More icon */}
            <Ionicons name="ellipsis-vertical" size={20} color={COLORS.grey} />
          </View>
          {/* Post Text */}
          <Text style={styles.text}>{post.text}</Text>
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
            <TouchableOpacity style={styles.footerIcon} onPress={() => handleLike(post.id)}>
              <Ionicons
                name={likedPosts[post.id] ? "heart" : "heart-outline"}
                size={22}
                color={likedPosts[post.id] ? "#e2295b" : COLORS.grey}
              />
              <Text style={styles.footerText}>Like</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.footerIcon} onPress={() => handleComment(post.id)}>
              <Ionicons name="chatbubble-outline" size={22} color={COLORS.grey} />
              <Text style={styles.footerText}>Comment</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.footerIcon} onPress={() => handleShare(post.id)}>
              <Ionicons name="share-social-outline" size={22} color={COLORS.grey} />
              <Text style={styles.footerText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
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
