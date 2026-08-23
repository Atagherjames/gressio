// components/community/CommunityList.tsx
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useTrendsFeed } from '@/hooks/usePost';
import { CommunityListProps } from '@/types/screen';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  TextInput,
  View
} from 'react-native';
import CommunityCard from './CommunityCard';
import TrendPostCard from './TrendPostCard';

const CommunityList: React.FC<CommunityListProps> = ({
  activeTab,
  data,
  tabBarHeight,
  onOpenCommunity,
  onJoinCommunity,
  searchQuery,
  onSearchChange,
}) => {
  const router = useRouter();

  // ─── Trends feed ───────────────────────────────────────────────────────────
  const {
    data: trendsPages,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: trendsLoading,
  } = useTrendsFeed();

  const trendPosts = trendsPages?.pages.flatMap((p: any) => p?.data || p || []) ?? [];

  // ─── Render ────────────────────────────────────────────────────────────────

  if (activeTab === 'trends') {
    return (
      <FlatList
        data={trendPosts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: tabBarHeight + 20 }}
        showsVerticalScrollIndicator={false}
        onEndReached={() => hasNextPage && fetchNextPage()}
        onEndReachedThreshold={0.3}
        ListEmptyComponent={
          trendsLoading ? (
            <View style={styles.center}>
              <ActivityIndicator color={COLORS.primary} />
            </View>
          ) : (
            <View style={styles.center} />
          )
        }
        ListFooterComponent={
          isFetchingNextPage ? (
            <ActivityIndicator color={COLORS.primary} style={{ marginVertical: 16 }} />
          ) : null
        }
        renderItem={({ item }) => (
          <TrendPostCard
            id={item.id}
            authorId={item.author?.id}
            name={
              item.author
                ? `${item.author.firstName ?? ''} ${item.author.lastName ?? ''}`.trim() || item.author.username
                : 'User'
            }
            username={item.author?.username || 'user'}
            profileImg={
              item.author?.profileImage
                ? { uri: item.author.profileImage }
                : require('@/assets/images/Avatar.png')
            }
            text={item.description || item.title || ''}
            mediaUrls={item.mediaUrls ?? []}
            likeCount={item.likeCount ?? 0}
            commentCount={item.commentCount ?? 0}
            shareCount={item.shareCount ?? 0}
            isLiked={item.isLiked ?? false}
          />
        )}
      />
    );
  }

  // ─── Community / Channels list ─────────────────────────────────────────────
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{
        paddingBottom: tabBarHeight + 20,
        paddingTop: 16,
        paddingHorizontal: 16,
      }}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={styles.searchWrapper}>
          <TextInput
            placeholder={'Search Community'}
            placeholderTextColor={COLORS.greyDark}
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={onSearchChange}
          />
          <Ionicons name="search-outline" size={16} color={COLORS.primary} style={styles.searchIcon} />
        </View>
      }
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      renderItem={({ item }) => (
        <CommunityCard
          community={item}
          onPress={() => onOpenCommunity(item.id)}
          onJoin={() => onJoinCommunity?.(item.id)}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: COLORS.white,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: COLORS.primary,
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
  },
  searchIcon: {
    marginLeft: 8,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 60,
  },
});

export default CommunityList;
