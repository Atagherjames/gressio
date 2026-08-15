import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useLikePost } from '@/hooks/usePost';
import { Ionicons } from '@expo/vector-icons';
import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  Pressable,
  Share,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface ClipItemProps {
  item: any;
  isActive: boolean;
  onCommentPress: (id: string) => void;
}

const ClipItem = React.memo(({ item, isActive, onCommentPress }: ClipItemProps) => {
  const { mutate: likePost } = useLikePost();
  const [liked, setLiked] = useState(item.isLiked ?? false);
  const [localLikeCount, setLocalLikeCount] = useState(item.likeCount ?? 0);

  const player = useVideoPlayer(item.mediaUrl ?? '', (p) => {
    p.loop = true;
  });

  const { status } = useEvent(player, 'statusChange', { status: player.status });
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });

  // Play/pause based on visibility
  React.useEffect(() => {
    if (isActive) {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive, player]);

  const handleLike = () => {
    const wasLiked = liked;
    setLiked(!wasLiked);
    setLocalLikeCount(wasLiked ? localLikeCount - 1 : localLikeCount + 1);
    likePost(item.id);
  };

  const togglePlayPause = () => {
    if (player.playing) {
      player.pause();
    } else {
      player.play();
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: item.mediaUrl ? `Check out this clip: ${item.mediaUrl}` : `Check out this clip by ${item.author?.username ?? 'User'}`,
      });
    } catch (error: any) {
      console.error(error.message);
    }
  };

  return (
    <View style={styles.clipContainer}>
      {/* Video background */}
      {item.mediaUrl ? (
        <VideoView
          player={player}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          nativeControls={false}
        />
      ) : (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: COLORS.primary }]} />
      )}

      {/* Invisible overlay for tap-to-pause */}
      <Pressable style={StyleSheet.absoluteFill} onPress={togglePlayPause} />

      {/* Loading overlay */}
      {status === 'loading' && (
        <View style={[StyleSheet.absoluteFill, styles.center]} pointerEvents="none">
          <ActivityIndicator size="large" color={COLORS.white} />
        </View>
      )}

      {/* Play Icon when paused */}
      {!isPlaying && status !== 'loading' && (
        <View style={[StyleSheet.absoluteFill, styles.center]} pointerEvents="none">
          <Ionicons name="play" size={72} color="rgba(255, 255, 255, 0.7)" />
        </View>
      )}

      {/* Right sidebar */}
      <View style={styles.rightSidebar}>
        <TouchableOpacity style={styles.sideAction} onPress={handleLike}>
          <Ionicons
            name={liked ? 'heart' : 'heart-outline'}
            size={28}
            color={liked ? '#FF4D4D' : COLORS.white}
          />
          <AppText style={styles.sideActionCount}>{localLikeCount}</AppText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.sideAction} onPress={() => onCommentPress(item.id)}>
          <Ionicons name="chatbubble-ellipses" size={26} color={COLORS.white} />
          <AppText style={styles.sideActionCount}>{item.commentCount ?? 0}</AppText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.sideAction} onPress={handleShare}>
          <Ionicons name="arrow-redo" size={26} color={COLORS.white} />
          <AppText style={styles.sideActionCount}>{item.shareCount ?? 0}</AppText>
        </TouchableOpacity>

        {/* 
        <TouchableOpacity style={styles.sideAction}>
          <Ionicons name="ellipsis-vertical" size={22} color={COLORS.white} />
        </TouchableOpacity>
        */}
      </View>

      {/* Bottom info */}
      <View style={styles.bottomInfo}>
        <View style={styles.authorRow}>
          <Image
            source={
              item.author?.profileImage
                ? { uri: item.author.profileImage }
                : require('@/assets/images/Avatar.png')
            }
            style={styles.authorAvatar}
          />
          <View style={{ flex: 1 }}>
            <AppText style={styles.authorName}>
              {item.author?.username?.toUpperCase() ?? 'USER'}
            </AppText>
            {item.description ? (
              <AppText style={styles.caption} numberOfLines={2}>
                {item.description}
              </AppText>
            ) : null}
          </View>
          <TouchableOpacity style={styles.followBtn}>
            <AppText style={styles.followText}>FOLLOW</AppText>
          </TouchableOpacity>
        </View>

        {item.title ? (
          <View style={styles.audioRow}>
            <Ionicons name="musical-notes" size={14} color={COLORS.white} />
            <AppText style={styles.audioText} numberOfLines={1}>
              {item.title}
            </AppText>
          </View>
        ) : null}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  clipContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: COLORS.pureBlack,
  },
  rightSidebar: {
    position: 'absolute',
    right: 16,
    bottom: 140,
    alignItems: 'center',
    gap: 20,
  },
  sideAction: {
    alignItems: 'center',
    gap: 4,
  },
  sideActionCount: {
    color: COLORS.white,
    fontSize: 12,
    fontFamily: 'Inter-Bold',
  },
  bottomInfo: {
    position: 'absolute',
    bottom: 40,
    left: 16,
    right: 80,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  authorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  authorName: {
    color: COLORS.white,
    fontFamily: 'Inter-Bold',
    fontSize: 14,
  },
  caption: {
    color: COLORS.white,
    fontSize: 12,
    opacity: 0.85,
  },
  followBtn: {
    borderWidth: 1.5,
    borderColor: COLORS.white,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 8,
  },
  followText: {
    color: COLORS.white,
    fontSize: 11,
    fontFamily: 'Inter-Bold',
  },
  audioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  audioText: {
    color: COLORS.white,
    fontSize: 12,
    opacity: 0.85,
    flex: 1,
  },
});

export default ClipItem;
