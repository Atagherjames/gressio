import ClipCommentsSheet from '@/components/community/ClipCommentsSheet';
import ClipItem from '@/components/community/ClipItem';
import ClipsHeader from '@/components/community/ClipsHeader';
import CreateClipSheet from '@/components/community/CreateClipSheet';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useClipsFeed, useMarkPostAsSeen } from '@/hooks/usePost';
import { Ionicons } from '@expo/vector-icons';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useIsFocused } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Dimensions, StyleSheet, TouchableOpacity, View, ViewToken } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Spinner from 'react-native-loading-spinner-overlay';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const Index = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [commentPostId, setCommentPostId] = useState<string | null>(null);
  const [isCreateSheetVisible, setIsCreateSheetVisible] = useState(false);
  const [feedHeight, setFeedHeight] = useState(SCREEN_HEIGHT);
  const isFocused = useIsFocused();

  const [activeTab, setActiveTab] = useState<'for_you' | 'friend'>('for_you');
  const [sessionStartedAt, setSessionStartedAt] = useState(() => new Date().toISOString());
  const { mutate: markPostAsSeen } = useMarkPostAsSeen();

  const {
    data: clipsPages,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    refetch,
  } = useClipsFeed(activeTab, sessionStartedAt);

  const clips = clipsPages?.pages.flatMap((p) => p?.data || p) ?? [];


  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        const nextIdx = viewableItems[0].index ?? 0;
        setActiveIndex(nextIdx);
      }
    },
    []
  );

  // Forgiving View Tracking Algorithm
  // Only mark a video as seen if the user watches it for at least 3 seconds
  useEffect(() => {
    const currentClipId = clips[activeIndex]?.id;
    if (!currentClipId) return;

    const timer = setTimeout(() => {
      markPostAsSeen(currentClipId);
    }, 3000);

    return () => clearTimeout(timer); // Cancel if they swipe away before 3 seconds
  }, [activeIndex, clips, markPostAsSeen]);

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 60 }).current;

  const handleCommentPress = useCallback((id: string) => {
    setCommentPostId(id);
  }, []);

  const handleCommentClose = useCallback(() => {
    setCommentPostId(null);
  }, []);

  const router = useRouter();

  const tabBarHeight = useBottomTabBarHeight();
  const insets = useSafeAreaInsets();
  const bottomSpace = Math.max(0, tabBarHeight - insets.bottom);

  return (
    <ScreenWrapper bg={COLORS.pureBlack}>
      <KeyboardAwareScrollView
        style={{ marginBottom: bottomSpace }}
        contentContainerStyle={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bottomOffset={20}
      >
        <Spinner visible={isLoading} color={COLORS.white} />
        {/* Top navigation */}
        <ClipsHeader
          activeTab={activeTab}
          onTabPress={(tab) => {
            if (tab === 'inbox') {
              router.navigate('/(tabs)/notification?tab=message');
            } else if (tab === activeTab) {
              setSessionStartedAt(new Date().toISOString()); // Restart session
              refetch(); // Refresh feed on active tab click
            } else {
              setSessionStartedAt(new Date().toISOString()); // Restart session for new tab
              setActiveTab(tab as 'for_you' | 'friend');
            }
          }}
          onCreatePress={() => setIsCreateSheetVisible(true)}
        />

        {/* Clip feed */}
        <View
          style={{ flex: 1 }}
          onLayout={(e) => {
            if (e.nativeEvent.layout.height > 0) {
              setFeedHeight(e.nativeEvent.layout.height);
            }
          }}
        >
          <FlashList
            data={clips}
            keyExtractor={(item, index) => item?.id ? String(item.id) : String(index)}
            pagingEnabled
            snapToInterval={feedHeight}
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
                height={feedHeight}
                bottomPadding={20}
              />
            )}
          />
        </View>


        {!commentPostId && (
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => setIsCreateSheetVisible(true)}
          >
            <Ionicons name="add" size={32} color={COLORS.black} />
          </TouchableOpacity>
        )}

        {isCreateSheetVisible && (
          <CreateClipSheet onClose={() => setIsCreateSheetVisible(false)} />
        )}

        {/* Comments bottom sheet */}
        {commentPostId && (
          <ClipCommentsSheet
            postId={commentPostId}
            onClose={handleCommentClose}
          />
        )}
      </KeyboardAwareScrollView>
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
    bottom: 20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#D0C8FF',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
});

export default Index;
