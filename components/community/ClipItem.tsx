import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useLikePost } from '@/hooks/usePost';
import { useFollowUser } from '@/hooks/useUser';
import { useAuthStore } from '@/store/auth';
import { Ionicons } from '@expo/vector-icons';
import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useEffect, useState } from 'react';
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
import { WebView } from 'react-native-webview';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

import { ClipItemProps } from '@/types/clips';
import { useRouter } from 'expo-router';

const ClipItem = React.memo(({ item, isActive, onCommentPress, height, bottomPadding = 0 }: ClipItemProps) => {
  const router = useRouter();
  const { user } = useAuthStore();
  const { mutate: likePost } = useLikePost();
  const { mutate: followUser } = useFollowUser();
  const [liked, setLiked] = useState(item.isLiked ?? false);
  const [localLikeCount, setLocalLikeCount] = useState(item.likeCount ?? 0);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    setLiked(item.isLiked ?? false);
    setLocalLikeCount(item.likeCount ?? 0);
    setIsFollowing(item.author?.isFollowing ?? item.isFollowing ?? false);
  }, [item.id, item.author?.isFollowing, item.isFollowing, item.isLiked, item.likeCount]);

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

  const getYoutubeId = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const ytId = getYoutubeId(item.mediaUrl);

  return (
    <View style={[styles.clipContainer, height ? { height } : {}]}>
      {/* Video background */}
      {item.mediaUrl ? (
        ytId ? (
          <View style={StyleSheet.absoluteFill} pointerEvents={isActive ? "auto" : "none"}>
            <WebView
              style={StyleSheet.absoluteFill}
              source={{ uri: `https://www.youtube.com/embed/${ytId}?autoplay=${isActive ? 1 : 0}&controls=1&loop=1&playlist=${ytId}&playsinline=1` }}
              allowsInlineMediaPlayback
              mediaPlaybackRequiresUserAction={false}
              containerStyle={{ backgroundColor: COLORS.pureBlack }}
            />
          </View>
        ) : (
          <VideoView
            player={player}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            nativeControls={false}
          />
        )
      ) : (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: COLORS.primary }]} />
      )}

      {/* Invisible overlay for tap-to-pause (only for raw videos) */}
      {!ytId && <Pressable style={StyleSheet.absoluteFill} onPress={togglePlayPause} />}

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
      <View style={[styles.rightSidebar, { bottom: 120 + bottomPadding }]}>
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
      <View style={[styles.bottomInfo, { bottom: 20 + bottomPadding }]}>
        <View style={styles.authorRow}>


          {item.author?.profileImage ? (
            <TouchableOpacity onPress={() => router.push({ pathname: '/(tabs)/profile', params: { userId: item.author?.id } })}>
              <Image
                source={{ uri: item.author?.profileImage }}
                style={styles.authorAvatar}
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => router.push({ pathname: '/(tabs)/profile', params: { userId: item.author?.id } })}>
              <Ionicons name="person-circle" size={50} color={COLORS.white} />
            </TouchableOpacity>
          )}
          <View style={{ flex: 1 }}>
            <TouchableOpacity onPress={() => router.push({ pathname: '/(tabs)/profile', params: { userId: item.author?.id } })}>
              <AppText style={styles.authorName}>
                {item.author?.username?.toUpperCase() ?? 'USER'}
              </AppText>
            </TouchableOpacity>
            {item.description ? (
              <AppText style={styles.caption} numberOfLines={2}>
                {item.description}
              </AppText>
            ) : null}
          </View>
          {user?.id !== item.author?.id && (
            <TouchableOpacity
              style={[styles.followBtn]}
              onPress={() => {
                if (!item.author?.username) return;
                const previousState = isFollowing;
                setIsFollowing(!previousState);
                followUser(item.author.username, {
                  onError: () => setIsFollowing(previousState)
                });
              }}
            >
              <AppText style={styles.followText}>{isFollowing ? 'FOLLOWING' : 'FOLLOW'}</AppText>
            </TouchableOpacity>
          )}
        </View>

        {/* 
        {item.title ? (
          <View style={styles.audioRow}>
            <Ionicons name="musical-notes" size={14} color={COLORS.white} />
            <AppText style={styles.audioText} numberOfLines={1}>
              {item.title}
            </AppText>
          </View>
        ) : null}
        */}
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
