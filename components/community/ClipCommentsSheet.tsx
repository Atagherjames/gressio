import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useAuth } from '@/hooks/ctx';
import { useAddComment, usePostComments } from '@/hooks/usePost';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ClipCommentsSheetProps {
  postId: string;
  onClose: () => void;
}

const ClipCommentsSheet: React.FC<ClipCommentsSheetProps> = ({ postId, onClose }) => {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [commentText, setCommentText] = useState('');

  const {
    data: commentsPages,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = usePostComments(postId);

  const { mutate: addComment, isPending: isSubmitting } = useAddComment();

  const comments = commentsPages?.pages.flatMap((p: any) => p?.data || p) ?? [];

  const handleSend = () => {
    if (!commentText.trim() || isSubmitting) return;
    addComment({ postId, content: commentText.trim() });
    setCommentText('');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={StyleSheet.absoluteFill}
      pointerEvents="box-none"
    >
      <Animated.View
        entering={SlideInDown.springify()}
        exiting={SlideOutDown.springify()}
        style={[styles.sheet, { paddingBottom: Platform.OS === 'ios' ? Math.max(insets.bottom, 12) : 12 }]}
      >
        {/* Handle bar */}
        <View style={styles.handleBar} />

        {/* Header */}
        <View style={styles.header}>
          <AppText style={styles.headerTitle}>Comments</AppText>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={22} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* Comments list */}
        {isLoading ? (
          <ActivityIndicator color={COLORS.primary} style={{ marginTop: 24 }} />
        ) : (
          <FlatList
            data={comments}
            keyExtractor={(item: any, index: number) => item.id ? String(item.id) : String(index)}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            onEndReached={() => hasNextPage && fetchNextPage()}
            onEndReachedThreshold={0.3}
            ListFooterComponent={
              isFetchingNextPage ? <ActivityIndicator color={COLORS.primary} /> : null
            }
            ListEmptyComponent={
              <AppText style={styles.empty}>No comments</AppText>
            }
            renderItem={({ item }: { item: any }) => (
              <View style={styles.commentRow}>
                <Image
                  source={
                    item.author?.profileImage
                      ? { uri: item.author.profileImage }
                      : require('@/assets/images/Avatar.png')
                  }
                  style={styles.avatar}
                />
                <View style={styles.commentContent}>
                  <AppText style={styles.commentAuthor}>{item.author?.username ?? 'User'}</AppText>
                  <AppText style={styles.commentText}>{item.content}</AppText>
                </View>
              </View>
            )}
          />
        )}

        {/* Input bar */}
        <View style={styles.floatingInputWrapper}>
          <Image
            source={
              user?.profileImage
                ? { uri: user.profileImage }
                : require('@/assets/images/Avatar.png')
            }
            style={styles.inputAvatar}
          />
          <TextInput
            style={styles.input}
            placeholder="Write your message"
            placeholderTextColor={COLORS.greyMedium}
            value={commentText}
            onChangeText={setCommentText}
            returnKeyType="send"
            onSubmitEditing={handleSend}
          />
          <TouchableOpacity
            style={[styles.sendBtn, (!commentText.trim() || isSubmitting) && styles.sendBtnDisabled]}
            onPress={handleSend}
            disabled={!commentText.trim() || isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator size="small" color="#A3A1F7" />
            ) : (
              <Ionicons name="send" size={24} color="#A3A1F7" />
            )}
          </TouchableOpacity>
        </View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '60%',
    paddingTop: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 20,
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: '#D1D5DB',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: COLORS.primary,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  commentContent: {
    flex: 1,
    paddingTop: 2,
  },
  commentAuthor: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: COLORS.black,
    marginBottom: 4,
  },
  commentText: {
    fontSize: 14,
    color: '#4B5563',
  },
  empty: {
    textAlign: 'center',
    color: COLORS.greyDark,
    marginTop: 24,
    fontSize: 14,
  },
  floatingInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    padding: 8,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    gap: 8,
  },
  inputAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 50,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.black,
  },
  sendBtn: {
    paddingHorizontal: 8,
    paddingRight: 12,
    justifyContent: 'center',
  },
  sendBtnDisabled: {
    opacity: 0.5,
  },
});

export default ClipCommentsSheet;
