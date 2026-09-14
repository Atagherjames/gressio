import ClipBottomInfo from '@/components/community/ClipBottomInfo';
import ClipRightSidebar from '@/components/community/ClipRightSidebar';
import NativeClipPlayer from '@/components/ui/NativeClipPlayer';
import COLORS from '@/constants/colors';
import { useLikePost } from '@/hooks/usePost';
import { useFollowUser } from '@/hooks/useUser';
import { useAuthStore } from '@/store/auth';
import { ClipItemProps } from '@/types/clips';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, Share, StyleSheet, View } from 'react-native';
import { documentDirectory, downloadAsync } from 'expo-file-system/legacy';
import { saveSecureItem, getSecureItem } from '@/hooks/function';
import { toast } from '@/utils/toast';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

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

  const handleLike = () => {
    const wasLiked = liked;
    setLiked(!wasLiked);
    setLocalLikeCount(wasLiked ? localLikeCount - 1 : localLikeCount + 1);
    likePost(item.id);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: item.mediaUrl ? `Check out this clip: ${item.mediaUrl}` : `Check out this clip by ${item.author?.username ?? 'User'}`,
      });
    } catch (error: any) {
    }
  };

  const handleDownload = async () => {
    if (!item.mediaUrl) return;
    try {
      const extensionMatch = item.mediaUrl.match(/\.([a-zA-Z0-9]+)(?:[\?#]|$)/);
      const extension = extensionMatch ? extensionMatch[1] : 'mp4';
      const titleStr = item.author?.username ? `Clip_by_${item.author.username}` : `Clip_${item.id}`;
      const fileName = `${titleStr.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.${extension}`;
      const fileUri = `${documentDirectory}${fileName}`;
      
      const downloadResult = await downloadAsync(item.mediaUrl, fileUri);
      
      if (downloadResult.status === 200) {
        const existingDownloads = (await getSecureItem<any[]>('downloaded_materials')) || [];
        
        const isAlreadyDownloaded = existingDownloads.some(download => download.id === `clip-${item.id}`);
        if (!isAlreadyDownloaded) {
          const newDownload = {
            id: `clip-${item.id}`,
            courseId: 'CLIP',
            title: `${titleStr}.${extension}`,
            extension: extension,
            uri: downloadResult.uri,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          };
          await saveSecureItem('downloaded_materials', [...existingDownloads, newDownload]);
        }
        toast({ title: 'Success', message: 'Clip downloaded successfully. You can find it in the Downloads tab.', preset: 'done' });
      } else {
        toast({ title: 'Error', message: 'Failed to download the clip.', preset: 'error' });
      }
    } catch (error) {
      console.error('Download error:', error);
      toast({ title: 'Error', message: 'An error occurred while downloading.', preset: 'error' });
    }
  };

  return (
    <View style={[styles.clipContainer, height ? { height } : {}]}>
      {item.mediaUrl ? (
        <NativeClipPlayer
          mediaUrl={item.mediaUrl}
          isActive={isActive}
          onDoubleTap={handleLike}
        />
      )
        : (
          <View style={[StyleSheet.absoluteFill, { backgroundColor: COLORS.primary }]} />
        )}

      <ClipRightSidebar
        liked={liked}
        likeCount={localLikeCount}
        commentCount={item.commentCount ?? 0}
        shareCount={item.shareCount ?? 0}
        onLike={handleLike}
        onComment={() => onCommentPress(item.id)}
        onShare={handleShare}
        onDownload={handleDownload}
        bottomPadding={bottomPadding}
      />

      <ClipBottomInfo
        item={item}
        currentUserId={user?.id}
        isFollowing={isFollowing}
        onFollowToggle={(username) => {
          const previousState = isFollowing;
          setIsFollowing(!previousState);
          followUser(username, {
            onError: () => setIsFollowing(previousState)
          });
        }}
        bottomPadding={bottomPadding}
      />
    </View>
  );
});

export default ClipItem;

const styles = StyleSheet.create({
  clipContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: COLORS.pureBlack,
  },
});
