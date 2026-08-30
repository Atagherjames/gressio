import ProfileClips from '@/components/ProfileClip';
import ProfileHeader from '@/components/ProfileHeader';
import ProfilePosts from '@/components/ProfilePost';
import ProfileTabs from '@/components/ProfileTabs';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import ProfileHeaderRow from '@/components/ui/ProfileHeaderRow';
import COLORS from '@/constants/colors';
import { profileData } from '@/constants/data';
import { useUserFeed } from '@/hooks/usePost';
import { useFollowUser, useUserProfile } from '@/hooks/useUser';
import { useAuthStore } from '@/store/auth';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const OWN_TABS = ['ALL', 'POST', 'CLIP', 'SAVED'];
const PUBLIC_TABS = ['ALL', 'POST', 'CLIP'];
const HEADER_ROW_HEIGHT = 44;

const ProfileScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { user: authUser } = useAuthStore();
  const { userId, username: paramUsername } = useLocalSearchParams<{ userId?: string; username?: string }>();

  // Determine target identifier (userId takes precedence, then username, fallback to current logged-in user)
  const targetIdentifier = userId || paramUsername || authUser?.id || authUser?.username || '';

  const { data: profileUser, isLoading: isProfileLoading } = useUserProfile(targetIdentifier);

  const isOwnProfile = Boolean(
    !targetIdentifier ||
    (authUser?.id && (targetIdentifier === authUser.id || profileUser?.id === authUser.id)) ||
    (authUser?.username && targetIdentifier === authUser.username)
  );

  const availableTabs = isOwnProfile ? OWN_TABS : PUBLIC_TABS;
  const [activeTab, setActiveTab] = useState(availableTabs[0]);

  const { data: feedPages, isLoading: isFeedLoading } = useUserFeed(targetIdentifier, activeTab);
  const { mutate: followUser } = useFollowUser();

  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState<number>(0);

  useEffect(() => {
    if (!availableTabs.includes(activeTab)) {
      setActiveTab(availableTabs[0]);
    }
  }, [availableTabs, activeTab]);

  useEffect(() => {
    if (profileUser) {
      setIsFollowing(profileUser.isFollowing ?? false);
      setFollowersCount(profileUser.followerCount ?? 0);
    }
  }, [profileUser]);

  const handleFollowToggle = () => {
    if (!targetIdentifier || isOwnProfile) return;
    const prevFollowing = isFollowing;
    const nextFollowing = !prevFollowing;
    setIsFollowing(nextFollowing);
    setFollowersCount(nextFollowing ? followersCount + 1 : Math.max(0, followersCount - 1));

    followUser(profileUser?.id || targetIdentifier, {
      onError: () => {
        setIsFollowing(prevFollowing);
        setFollowersCount(profileUser?.followerCount ?? 0);
      },
    });
  };

  const fetchedPosts = feedPages?.pages.flatMap((p: any) => Array.isArray(p) ? p : (p?.data || [])) ?? [];

  const allClips = fetchedPosts
    .filter((p: any) => p.type === 'CLIP' || activeTab === 'CLIP')
    .map((p: any) => ({
      id: p.id,
      image: p.thumbnailUrl ? { uri: p.thumbnailUrl } : { uri: p.mediaUrl || 'https://via.placeholder.com/150' },
    }));

  const allPosts = fetchedPosts
    .filter((p: any) => (p.type === 'POST' || !p.type) && activeTab !== 'CLIP')
    .map((p: any) => ({
      id: p.id,
      profileImg: p.author?.profileImage || null,
      username: p.author?.username ?? profileUser?.username ?? 'user',
      handle: p.author?.username ?? profileUser?.username ?? 'user',
      text: p.description || p.title || '',
      images: p.mediaUrls?.length > 0 ? p.mediaUrls.map((uri: string) => ({ uri })) : null,
      isLiked: p.isLiked || false,
      likeCount: p.likeCount || 0,
      commentCount: p.commentCount || 0,
      shareCount: p.shareCount || 0,
    }));

  const TAB_BAR_HEIGHT = 110 + insets.bottom;

  const isLoading = isProfileLoading || isFeedLoading;

  const renderEmptyState = () => (
    isLoading ? (
      <View style={{ paddingVertical: 40, alignItems: 'center' }}>
        <ActivityIndicator color={COLORS.primary} />
      </View>
    ) : (
      <View style={{ paddingVertical: 40, alignItems: 'center' }}>
        <Ionicons name="folder-open-outline" size={48} color={COLORS.greyDark} style={{ marginBottom: 12, opacity: 0.5 }} />
        <AppText style={{ color: COLORS.greyDark, fontSize: 16 }}>
          Nothing found
        </AppText>
      </View>
    )
  );

  const displayUsername = profileUser?.username || (isOwnProfile ? authUser?.username : '') || profileData.username;
  const displayBio = profileUser?.bio ?? (isOwnProfile ? authUser?.bio : '') ?? profileData.bio;
  const displayFollowing = profileUser?.followingCount ?? (isOwnProfile ? authUser?.followingCount : 0) ?? profileData.following;
  const displayLikes = profileUser?.likeCount ?? (isOwnProfile ? authUser?.likeCount : 0) ?? profileData.likes;
  const displayAvatar = profileUser?.profileImage || (isOwnProfile && authUser?.profileImage ? authUser.profileImage : null);

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Fixed header row: back + hamburger */}
        <ProfileHeaderRow isOwnProfile={isOwnProfile} />

        {/* Scrollable profile content */}
        <ScrollView
          style={{ backgroundColor: COLORS.milky }}
          contentContainerStyle={{
            paddingBottom: TAB_BAR_HEIGHT,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* The visible ProfileHeader section (avatar, bio, stats, buttons) */}
          <ProfileHeader
            userId={profileUser?.id || targetIdentifier}
            username={displayUsername}
            bio={displayBio}
            followers={followersCount}
            following={displayFollowing}
            likes={displayLikes}
            profilePic={displayAvatar}
            isFollowing={isFollowing}
            isOwnProfile={isOwnProfile}
            onFollowToggle={handleFollowToggle}
          />

          <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} tabs={availableTabs} />

          {activeTab === 'ALL' ? (
            fetchedPosts.length > 0 ? (
              <>
                {allClips.length > 0 && <ProfileClips clips={allClips} />}
                <ProfilePosts posts={allPosts} />
              </>
            ) : renderEmptyState()
          ) : activeTab === 'CLIP' ? (
            allClips.length > 0 ? <ProfileClips clips={allClips} grid /> : renderEmptyState()
          ) : activeTab === 'POST' ? (
            allPosts.length > 0 ? <ProfilePosts posts={allPosts} /> : renderEmptyState()
          ) : activeTab === 'SAVED' ? (
            allPosts.length > 0 ? <ProfilePosts posts={allPosts} /> : renderEmptyState()
          ) : null}
        </ScrollView>
      </SafeAreaView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  fixedHeaderRow: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: HEADER_ROW_HEIGHT,
    zIndex: 30,
    backgroundColor: COLORS.primary,
  },
});

export default ProfileScreen;