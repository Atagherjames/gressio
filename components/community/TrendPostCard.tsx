import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Share } from 'react-native';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useLikePost } from '@/hooks/usePost';

export interface TrendPostCardProps {
  id: string;
  username: string;
  handle: string;
  profileImg: any;
  text: string;
  mediaUrls?: string[];
  likeCount: number;
  commentCount: number;
  shareCount?: number;
  isLiked?: boolean;
  disableNavigation?: boolean;
}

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
  username,
  handle,
  profileImg,
  text,
  mediaUrls = [],
  likeCount,
  commentCount,
  shareCount = 0,
  isLiked = false,
  disableNavigation = false,
}) => {
  const router = useRouter();
  const { mutate: likePost } = useLikePost();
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

  return (
    <View style={styles.cardContainer}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Image source={typeof profileImg === 'string' ? { uri: profileImg } : profileImg} style={styles.avatar} />
          <View>
            <AppText style={styles.username}>{username}</AppText>
            <View style={styles.handleRow}>
              <AppText style={styles.handle}>@{handle}</AppText>
              <Ionicons name="gift-outline" size={14} color={COLORS.greyDark} style={{ marginLeft: 4 }} />
            </View>
          </View>
        </View>
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <TouchableOpacity 
        onPress={() => !disableNavigation && router.push(`/community/post/${id}` as any)} 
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
            color={liked ? '#e2295b' : COLORS.white}
          />
          <AppText style={styles.actionText}>{localLikeCount > 0 ? localLikeCount : 'Like'}</AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => !disableNavigation && router.push(`/community/post/${id}` as any)}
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
  username: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: COLORS.primary,
  },
  handleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  handle: {
    fontSize: 12,
    color: COLORS.greyDark,
  },
  postText: {
    fontSize: 14,
    color: COLORS.primary,
    lineHeight: 20,
    paddingHorizontal: 16,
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
