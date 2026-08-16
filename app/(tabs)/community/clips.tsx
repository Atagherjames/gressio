import ClipCommentsSheet from '@/components/community/ClipCommentsSheet';
import ClipItem from '@/components/community/ClipItem';
import ClipsHeader from '@/components/community/ClipsHeader';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useClipsFeed } from '@/hooks/usePost';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import React, { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, Dimensions, StyleSheet, TouchableOpacity, View, ViewToken } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const ClipsScreen = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [commentPostId, setCommentPostId] = useState<string | null>(null);
  const isFocused = useIsFocused();

  const {
    data: clipsPages,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useClipsFeed();

  const clips = clipsPages?.pages.flatMap((p) => p?.data || p) ?? [];

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setActiveIndex(viewableItems[0].index ?? 0);
      }
    },
    []
  );

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 60 }).current;

  // Memoize the handler to prevent ClipItem re-renders
  const handleCommentPress = useCallback((id: string) => {
    setCommentPostId(id);
  }, []);


  return (
    <ScreenWrapper bg={COLORS.pureBlack} statusBarBg={COLORS.pureBlack}>

      <Spinner visible={isLoading} color={COLORS.primary} />
      {/* Top navigation */}
      <ClipsHeader />

      {/* Clip feed */}
      <FlashList
        data={clips}
        keyExtractor={(item, index) => item?.id ? String(item.id) : String(index)}
        pagingEnabled
        snapToInterval={SCREEN_HEIGHT}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        onEndReached={() => hasNextPage && fetchNextPage()}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={
          isLoading ? null : (
            <View style={[styles.clipContainer, styles.center]}>
              <AppText style={{ color: COLORS.white, fontSize: 16 }}>
                No clips yet. Be the first!
              </AppText>
            </View>
          )
        }
        ListFooterComponent={
          isFetchingNextPage ? (
            <View style={[styles.clipContainer, styles.center]}>
              <ActivityIndicator color={COLORS.white} />
            </View>
          ) : null
        }
        renderItem={({ item, index }) => (
          <ClipItem
            item={item}
            isActive={index === activeIndex && isFocused}
            onCommentPress={handleCommentPress}
          />
        )}
      />

      {/* Global CTA button */}
      {!commentPostId && (
        <TouchableOpacity style={styles.ctaButton}>
          <Ionicons name="add" size={32} color={COLORS.black} />
        </TouchableOpacity>
      )}

      {/* Comments bottom sheet */}
      {commentPostId && (
        <ClipCommentsSheet
          postId={commentPostId}
          onClose={() => setCommentPostId(null)}
        />
      )}
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.pureBlack,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  clipContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: COLORS.pureBlack,
  },
  ctaButton: {
    position: 'absolute',
    right: 16,
    bottom: 80,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#D0C8FF',
    borderWidth: 2,
    borderColor: COLORS.black,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
});

export default ClipsScreen;
