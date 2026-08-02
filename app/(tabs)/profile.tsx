import ProfileClips from '@/components/ProfileClip';
import ProfileHeader from '@/components/ProfileHeader';
import ProfilePosts from '@/components/ProfilePost';
import ProfileTabs from '@/components/ProfileTabs';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import ProfileHeaderRow from '@/components/ui/ProfileHeaderRow';
import COLORS from '@/constants/colors';
import { profileData } from '@/constants/data';
import { useAuthStore } from '@/store/auth';
import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const TABS = ['ALL', 'POST', 'CLIP', 'SAVED'];
const HEADER_ROW_HEIGHT = 44;

const ProfileScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const insets = useSafeAreaInsets();
  const { user } = useAuthStore();

  const TAB_BAR_HEIGHT = 20 + (Platform.OS === 'ios' ? 20 : 10) + insets.bottom;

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
            <>
              <ProfileClips clips={profileData.clips} />
              <ProfilePosts posts={profileData.posts} />
            </>
          ) : activeTab === 'CLIP' ? (
            <ProfileClips clips={profileData.clips} grid />
          ) : activeTab === 'POST' ? (
            <ProfilePosts posts={profileData.posts} />
          ) : activeTab === 'SAVED' ? (
            profileData.saved && profileData.saved.length > 0 ? (
              <ProfilePosts posts={profileData.saved} />
            ) : (
              <View style={{ paddingVertical: 40 }}>
                <AppText style={{ color: COLORS.grey, fontSize: 16, textAlign: 'center' }}>
                  No saved posts
                </AppText>
              </View>
            )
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
