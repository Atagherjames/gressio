import ScreenWrapper from '@/components/ScreenWrapper';
import CommunityHeader from '@/components/community/CommunityHeader';
import CommunityNavbar from '@/components/community/CommunityNavBar';
import TrendPostCard from '@/components/community/TrendPostCard';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { useCommunityDetails, useJoinCommunity } from '@/hooks/useCommunity';
import { useCommunityPosts } from '@/hooks/usePost';
import { useAuthStore } from '@/store/auth';
import { TopTab } from '@/types/screen';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Dimensions, FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

const { width } = Dimensions.get('window');

const Index = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = React.useState<TopTab>('community');

  const handleTabChange = (tab: TopTab) => {
    setActiveTab(tab);
    if (tab !== 'community') {
      router.push('/community');
    }
  };

  const { data: community, isLoading: isCommunityLoading } = useCommunityDetails(id as string);
  const {
    data: postsData,
    isLoading: isPostsLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useCommunityPosts(id as string);

  const { mutate: joinCommunity, isPending: isJoining } = useJoinCommunity();

  const handleJoin = () => {
    if (community?.id && !community.isJoined) {
      joinCommunity(community.id);
    }
  };

  const posts = postsData?.pages.flatMap((page: any) => page?.data || page || []) || [];

  return (
    <ScreenWrapper>
      <Spinner visible={isCommunityLoading || isJoining} color={COLORS.primary} />
      <CommunityNavbar
        isNested={true}
        title="Community"
      />

      <View style={styles.container}>
        <FlatList
          data={posts}
          keyExtractor={(item, index) => item?.id ? `${item.id}-${index}` : String(index)}
          ListHeaderComponent={
            <CommunityHeader
              community={community}
              isJoining={isJoining}
              onJoin={handleJoin}
            />
          }
          renderItem={({ item }) => (
            <TrendPostCard
              id={item.id}
              authorId={item.author?.id}
              name={item.author ? `${item.author.firstName ?? ''} ${item.author.lastName ?? ''}`.trim() || item.author.username : 'User'}
              username={item.author?.username || 'user'}
              profileImg={item.author?.profileImage ? { uri: item.author.profileImage } : require('@/assets/images/Avatar.png')}
              text={item.description || item.title}
              mediaUrls={item.mediaUrls || []}
              likeCount={item.likeCount}
              commentCount={item.commentCount}
              shareCount={item.shareCount}
              isLiked={item.isLiked}
              communityId={id}
            />
          )}
          contentContainerStyle={{ paddingBottom: 180 }}
          showsVerticalScrollIndicator={false}
          onEndReached={() => {
            if (hasNextPage) {
              fetchNextPage();
            }
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? (
              <ActivityIndicator size="small" color={COLORS.primary} style={{ margin: 20 }} />
            ) : null
          }
          ListEmptyComponent={
            !isPostsLoading && community ? (
              <View style={styles.emptyContainer}>
                <Ionicons name="chatbubbles-outline" size={60} color={COLORS.greyLight} style={{ marginBottom: 16 }} />
                <AppText style={styles.emptyText}>No posts yet.</AppText>
              </View>
            ) : null
          }
        />

        {community?.isJoined && (
          <TouchableOpacity
            style={styles.fab}
            activeOpacity={0.8}
            onPress={() => router.push(`/community/create-trend?communityId=${community.id}`)}
          >
            <Ionicons name="add" size={30} color={COLORS.white} />
          </TouchableOpacity>
        )}
      </View>
    </ScreenWrapper>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.greyDark,
    fontSize: 16,
  },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
});
