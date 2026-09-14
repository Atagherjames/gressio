import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useAuth } from '@/hooks/ctx';
import { useAddComment, usePostComments } from '@/hooks/usePost';
import { Ionicons } from '@expo/vector-icons';
import { BottomSheetBackdrop, BottomSheetFlatList, BottomSheetModal, BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ClipCommentsSheetProps {
  postId: string;
  onClose: () => void;
}

const ClipCommentsSheet: React.FC<ClipCommentsSheetProps> = ({ postId, onClose }) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [commentText, setCommentText] = useState('');
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  useEffect(() => {
    bottomSheetRef.current?.present();
  }, []);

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
    <BottomSheetModal
      ref={bottomSheetRef}
      index={0}
      snapPoints={['75%']}
      enableDynamicSizing={false}
      enablePanDownToClose
      onDismiss={onClose}
      keyboardBehavior="extend"
      keyboardBlurBehavior="restore"
      backdropComponent={(props) => (
        <BottomSheetBackdrop {...props} opacity={0.5} disappearsOnIndex={-1} appearsOnIndex={0} pressBehavior="close" />
      )}
      handleIndicatorStyle={styles.handleBar}
      backgroundStyle={styles.background}
    >
      <View style={styles.sheetContent}>
        {/* Header */}
        <View style={styles.header}>
          <AppText style={styles.headerTitle}>Comments</AppText>
          <TouchableOpacity onPress={() => bottomSheetRef.current?.close()}>
            <Ionicons name="close" size={22} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* Comments list */}
        <View style={styles.listContainer}>
          {isLoading ? (
            <ActivityIndicator color={COLORS.primary} style={{ marginTop: 24 }} />
          ) : (
            <BottomSheetFlatList
              style={{ flex: 1 }}
              data={comments}
              keyExtractor={(item: any, index: number) =>
                item.id ? String(item.id) : String(index)
              }
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              onEndReached={() => hasNextPage && fetchNextPage()}
              onEndReachedThreshold={0.3}
              ListFooterComponent={
                isFetchingNextPage ? <ActivityIndicator color={COLORS.primary} /> : null
              }
              ListEmptyComponent={
                <AppText style={styles.empty}>No comments yet</AppText>
              }
              renderItem={({ item }: { item: any }) => (
                <View style={styles.commentRow}>
                  <TouchableOpacity
                    onPress={() => {
                      if (item.author?.id) {
                        bottomSheetRef.current?.close();
                        router.navigate({
                          pathname: '/(tabs)/profile',
                          params: { userId: item.author.id },
                        });
                      }
                    }}
                  >
                    {item.author?.profileImage ? (
                      <Image
                        source={{ uri: item.author.profileImage }}
                        style={styles.avatar}
                      />
                    ) : (
                      <Ionicons name="person-circle" size={44} color={COLORS.primary} />
                    )}
                  </TouchableOpacity>
                  <View style={styles.commentContent}>
                    <TouchableOpacity
                      onPress={() => {
                        if (item.author?.id) {
                          bottomSheetRef.current?.close();
                          router.navigate({
                            pathname: '/(tabs)/profile',
                            params: { userId: item.author.id },
                          });
                        }
                      }}
                    >
                      <AppText style={styles.commentAuthor}>
                        {item.author?.username ?? ''}
                      </AppText>
                    </TouchableOpacity>
                    <AppText style={styles.commentText}>{item.content}</AppText>
                  </View>
                </View>
              )}
            />
          )}
        </View>

        {/* Input bar */}
        <View style={[styles.floatingInputWrapper, { marginBottom: Math.max(insets.bottom, 16) }]}>
          {user?.profileImage ? (
            <Image
              source={{ uri: user.profileImage }}
              style={styles.inputAvatar}
            />
          ) : (
            <Ionicons name="person-circle" size={44} color={COLORS.primary} />
          )}
          <BottomSheetTextInput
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
      </View>
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  background: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  sheetContent: {
    flex: 1,
    flexDirection: 'column',
  },
  listContainer: {
    flex: 1,
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: '#D1D5DB',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 10,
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
    marginLeft: 12,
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
    backgroundColor: '#fff',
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
