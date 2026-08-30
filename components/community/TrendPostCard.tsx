import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useDeletePost, useLikePost } from '@/hooks/usePost';
import { useAuthStore } from '@/store/auth';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Image, Share, StyleSheet, TouchableOpacity, View } from 'react-native';

import { TrendPostCardProps } from '@/types/screen';

import Avatar from '@/components/ui/Avatar';

// ─── Image Grid ───────────────────────────────────────────────────────────────

const ImageGrid: React.FC<{ images: string[] }> = ({ images }) => {
  if (images.length === 0) return null;

  if (images.length === 1) {
    return (
      <Image
        source={{ uri: images[0] }}
        style={styles.singleImage}
        resizeMode="cover"
      />
    );
  }

  if (images.length === 2) {
    return (
      <View style={styles.gridRow}>
        {images.map((img, i) => (
          <Image key={i} source={{ uri: img }} style={styles.halfImage} resizeMode="cover" />
        ))}
      </View>
    );
  }

  // 3+ images: 2-column grid
  const rows: string[][] = [];
  for (let i = 0; i < images.length; i += 2) {
    rows.push(images.slice(i, i + 2));
  }
  return (
    <View>
      {rows.map((row, ri) => (
        <View key={ri} style={styles.gridRow}>
          {row.map((img, ci) => (
            <Image
              key={ci}
              source={{ uri: img }}
              style={row.length === 1 ? styles.singleImage : styles.halfImage}
              resizeMode="cover"
            />
          ))}
        </View>
      ))}
    </View>
  );
};

// ─── Card ─────────────────────────────────────────────────────────────────────

const TrendPostCard: React.FC<TrendPostCardProps> = ({
  id,
  authorId,
  name,
  username,
  profileImg,
  text,
  mediaUrls = [],
  likeCount,
  commentCount,
  shareCount = 0,
  isLiked = false,
  disableNavigation = false,
  communityId,
}) => {
  const router = useRouter();
  const { user } = useAuthStore();
  const { mutate: likePost } = useLikePost();
  const deletePostMutation = useDeletePost();
  const [liked, setLiked] = useState(isLiked);
  const [localLikeCount, setLocalLikeCount] = useState(likeCount);

  useEffect(() => {
    setLiked(isLiked);
    setLocalLikeCount(likeCount);
  }, [isLiked, likeCount]);

  const handleLike = () => {
    const wasLiked = liked;
    setLiked(!wasLiked);
    setLocalLikeCount(wasLiked ? localLikeCount - 1 : localLikeCount + 1);
    likePost(id);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this post on Gressio! https://gressio.com/post/${id}`,
      });
    } catch (error) {
      console.log('Error sharing', error);
    }
  };

  const handleDelete = () => {
    Alert.alert('Delete Post', 'Are you sure you want to delete this post?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deletePostMutation.mutate(id),
      },
    ]);
  };

  return (
    <View style={styles.cardContainer}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.userInfo}
          onPress={() => authorId && router.push({ pathname: '/(tabs)/profile', params: { userId: authorId } })}
          activeOpacity={0.8}
        >
          <Avatar source={profileImg} size={36} style={{ marginRight: 8 }} />
          <View>
            <AppText style={styles.name}>{name}</AppText>
            <View style={styles.handleRow}>
              <AppText style={styles.username}>@{username}</AppText>
              {/* <Ionicons name="gift-outline" size={14} color={COLORS.greyDark} style={{ marginLeft: 4 }} /> */}
            </View>
          </View>
        </TouchableOpacity>
        {user?.id === authorId && (
          <TouchableOpacity onPress={handleDelete}>
            <Ionicons name="ellipsis-vertical" size={20} color={COLORS.primary} />
          </TouchableOpacity>
        )}
      </View>

      {/* Content */}
      <TouchableOpacity
        onPress={() => !disableNavigation && router.push(`/(tabs)/community/post/${id}${communityId ? `?communityId=${communityId}` : ''}` as any)}
        activeOpacity={disableNavigation ? 1 : 0.8}
      >
        <AppText style={styles.postText}>{text}</AppText>
        <View style={styles.imageContainer}>
          <ImageGrid images={mediaUrls} />
        </View>
      </TouchableOpacity>

      {/* Action Bar */}
      <View style={styles.actionBar}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleLike}>
          <Ionicons
            name={liked ? 'heart' : 'heart-outline'}
            size={18}
            color={liked ? COLORS.red : COLORS.white}
          />
          <AppText style={styles.actionText}>{localLikeCount > 0 ? localLikeCount : 'Like'}</AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => !disableNavigation && router.push(`/(tabs)/community/post/${id}${communityId ? `?communityId=${communityId}` : ''}` as any)}
          activeOpacity={disableNavigation ? 1 : 0.2}
        >
          <Ionicons name="chatbubble-ellipses" size={18} color={COLORS.white} />
          <AppText style={styles.actionText}>{commentCount > 0 ? commentCount : 'Comment'}</AppText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={handleShare}>
          <Ionicons name="arrow-redo" size={18} color={COLORS.white} />
          <AppText style={styles.actionText}>{shareCount && shareCount > 0 ? shareCount : 'Share'}</AppText>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: COLORS.white,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  name: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: COLORS.primary,
  },
  handleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    fontSize: 12,
    color: COLORS.greyDark,
  },
  postText: {
    fontSize: 14,
    color: COLORS.primary,
    lineHeight: 20,
    paddingLeft: 68,
    paddingRight: 16,
    paddingBottom: 12,
  },
  imageContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  singleImage: {
    width: '100%',
    height: 220,
    borderRadius: 10,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 4,
  },
  halfImage: {
    flex: 1,
    height: 150,
    borderRadius: 8,
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
  },
  actionBtn: {
    alignItems: 'center',
  },
  actionText: {
    color: COLORS.white,
    fontSize: 10,
    marginTop: 4,
  },
});

export default TrendPostCard;
