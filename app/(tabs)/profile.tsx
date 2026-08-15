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
import { useAuthStore } from '@/store/auth';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, View, ActivityIndicator } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const TABS = ['ALL', 'POST', 'CLIP', 'SAVED'];
const HEADER_ROW_HEIGHT = 44;

const ProfileScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const insets = useSafeAreaInsets();
  const { user } = useAuthStore();
  
  const { data: feedPages, isLoading } = useUserFeed(user?.username ?? '', activeTab);
  const fetchedPosts = feedPages?.pages.flatMap((p) => p.data || []) ?? [];

  const allClips = fetchedPosts
    .filter((p: any) => p.type === 'CLIP')
    .map((p: any) => ({
      id: p.id,
      image: p.thumbnailUrl ? { uri: p.thumbnailUrl } : { uri: p.mediaUrl || 'https://via.placeholder.com/150' },
    }));

  const allPosts = fetchedPosts
    .filter((p: any) => p.type === 'POST' || !p.type)
    .map((p: any) => ({
      id: p.id,
      profileImg: p.author?.profileImage ? { uri: p.author.profileImage } : require('@/assets/images/Avatar.png'),
      username: p.author?.username ?? 'user',
      handle: p.author?.username ?? 'user',
      text: p.description || p.title || '',
      images: p.mediaUrls?.length > 0 ? p.mediaUrls.map((uri: string) => ({ uri })) : null,
      isLiked: p.isLiked || false,
      likeCount: p.likeCount || 0,
      commentCount: p.commentCount || 0,
      shareCount: p.shareCount || 0,
    }));

  const TAB_BAR_HEIGHT = 20 + (Platform.OS === 'ios' ? 20 : 10) + insets.bottom;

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

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Fixed header row: back + hamburger */}

        <ProfileHeaderRow />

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
            username={user?.username || profileData.username}
            bio={user?.bio || profileData.bio}
            followers={user?.followerCount ?? profileData.followers}
            following={user?.followingCount ?? profileData.following}
            likes={user?.likeCount ?? profileData.likes}
            profilePic={user?.profileImage ? { uri: user.profileImage } : profileData.profilePic}
          />

          <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} tabs={TABS} />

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