import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useDeletePost, useLikePost, useUpdatePost, useReportPost } from '@/hooks/usePost';
import EditPostModal from './EditPostModal';
import ReportPostModal from './ReportPostModal';
import { useAuthStore } from '@/store/auth';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Dimensions, FlatList, Image, Modal, Share, StyleSheet, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

import { TrendPostCardProps } from '@/types/screen';

import Avatar from '@/components/ui/Avatar';

// ─── Image Grid ───────────────────────────────────────────────────────────────

const TouchableImage = ({ uri, style, onPress }: { uri: string; style: any; onPress: () => void }) => (
  <TouchableOpacity style={style} activeOpacity={0.9} onPress={onPress}>
    <Image
      source={{ uri }}
      style={{ width: '100%', height: '100%', borderRadius: style.borderRadius || 0 }}
      resizeMode="cover"
    />
  </TouchableOpacity>
);

const ImageGrid: React.FC<{ images: string[]; onImagePress: (index: number) => void }> = ({ images, onImagePress }) => {
  if (images.length === 0) return null;

  if (images.length === 1) {
    return (
      <TouchableImage
        uri={images[0]}
        style={styles.singleImage}
        onPress={() => onImagePress(0)}
      />
    );
  }

  if (images.length === 2) {
    return (
      <View style={styles.gridRow}>
        {images.map((img, i) => (
          <TouchableImage key={i} uri={img} style={styles.halfImage} onPress={() => onImagePress(i)} />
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
          {row.map((img, ci) => {
            const index = ri * 2 + ci;
            return (
              <TouchableImage
                key={ci}
                uri={img}
                style={row.length === 1 ? styles.singleImage : styles.halfImage}
                onPress={() => onImagePress(index)}
              />
            );
          })}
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
  const updatePostMutation = useUpdatePost();
  const reportPostMutation = useReportPost();
  const [liked, setLiked] = useState(isLiked);
  const [localLikeCount, setLocalLikeCount] = useState(likeCount);
  const [modalVisible, setModalVisible] = useState(false);
  const [initialIndex, setInitialIndex] = useState(0);
  const [currentText, setCurrentText] = useState(text);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [reportModalVisible, setReportModalVisible] = useState(false);

  useEffect(() => {
    setLiked(isLiked);
    setLocalLikeCount(likeCount);
  }, [isLiked, likeCount]);

  useEffect(() => {
    setCurrentText(text);
  }, [text]);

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

  const handleOptions = () => {
    if (user?.id === authorId) {
      Alert.alert('Post Options', 'Manage your post', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Edit Post', onPress: () => setEditModalVisible(true) },
        { text: 'Delete Post', style: 'destructive', onPress: handleDelete },
      ]);
    } else {
      Alert.alert('Post Options', '', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Report Post', style: 'destructive', onPress: () => setReportModalVisible(true) },
      ]);
    }
  };

  return (
    <View style={styles.cardContainer}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.userInfo}
          onPress={() => authorId && router.navigate({ pathname: '/(tabs)/profile', params: { userId: authorId } })}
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
        <TouchableOpacity onPress={handleOptions} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="ellipsis-vertical" size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <TouchableOpacity
        onPress={() => !disableNavigation && router.navigate(`/(tabs)/community/post/${id}${communityId ? `?communityId=${communityId}` : ''}` as any)}
        activeOpacity={disableNavigation ? 1 : 0.8}
      >
        <AppText style={styles.postText}>{currentText}</AppText>
        <View style={styles.imageContainer}>
          <ImageGrid images={mediaUrls} onImagePress={(index) => {
            setInitialIndex(index);
            setModalVisible(true);
          }} />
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
          onPress={() => !disableNavigation && router.navigate(`/(tabs)/community/post/${id}${communityId ? `?communityId=${communityId}` : ''}` as any)}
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

      {/* Full Screen Image Viewer */}
      <Modal visible={modalVisible} transparent={true} animationType="fade" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.modalClose} onPress={() => setModalVisible(false)}>
            <Ionicons name="close" size={32} color={COLORS.white} />
          </TouchableOpacity>
          <FlatList
            data={mediaUrls}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            initialScrollIndex={initialIndex}
            getItemLayout={(_, index) => ({ length: SCREEN_WIDTH, offset: SCREEN_WIDTH * index, index })}
            keyExtractor={(_, index) => `img-${index}`}
            renderItem={({ item }) => (
              <View style={{ width: SCREEN_WIDTH, flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Image source={{ uri: item }} style={styles.fullScreenImage} resizeMode="contain" />
              </View>
            )}
          />
        </View>
      </Modal>

      <EditPostModal
        visible={editModalVisible}
        initialText={currentText}
        onClose={() => setEditModalVisible(false)}
        onSave={async (newText) => {
          await updatePostMutation.mutateAsync({ postId: id, payload: { description: newText } });
          setCurrentText(newText);
        }}
      />

      <ReportPostModal
        visible={reportModalVisible}
        onClose={() => setReportModalVisible(false)}
        onSubmit={async (reason, details) => {
          await reportPostMutation.mutateAsync({ postId: id, payload: { reason, details } });
        }}
      />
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

export default TrendPostCard;
