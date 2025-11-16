import ProfileClips from '@/components/ProfileClip';
import ProfileHeader from '@/components/ProfileHeader';
import ProfilePosts from '@/components/ProfilePost';
import ProfileTabs from '@/components/ProfileTabs';
import ScreenWrapper from '@/components/ScreenWrapper';
import ProfileHeaderRow from '@/components/ui/ProfileHeaderRow';
import COLORS from '@/constants/colors';
import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const TABS = ['ALL', 'POST', 'CLIP', 'SAVED'];
const HEADER_ROW_HEIGHT = 44;

const profileData = {
  username: 'JOHNSON SARAH',
  bio: 'Bio',
  followers: 267,
  following: 26700,
  likes: 206700,
  profilePic: require('@/assets/images/profile.png'),
  clips: [
    { id: '1', image: require('@/assets/images/podtwo.png') },
    { id: '2', image: require('@/assets/images/podone.png') },
    { id: '3', image: require('@/assets/images/podthree.png') },
    { id: '4', image: require('@/assets/images/profile.png') }
  ],
  posts: [
    {
      id: '1',
      profileImg: require('@/assets/images/profile.png'),
      username: 'JOHNSON SARAH',
      handle: '@rahson',
      text: 'Lorem ipsum id aenean aliquet lectus mi eu augue ut volutpat...',
      images: [
        require('@/assets/images/podtwo.png'),
        require('@/assets/images/podtwo.png'),
        require('@/assets/images/podtwo.png'),
        require('@/assets/images/podtwo.png'),
      ],
    },
    {
      id: '2',
      profileImg: require('@/assets/images/profile.png'),
      username: 'JOHNSON SARAH',
      handle: '@rahson',
      text: 'Another example post with different text and images...',
      images: [
        require('@/assets/images/podtwo.png'),
        require('@/assets/images/podtwo.png'),
      ],
    }
  ],
  saved: [
    {
      id: 's1',
      profileImg: require('@/assets/images/profile.png'),
      username: 'JOHNSON SARAH',
      handle: '@rahson',
      text: 'This is a saved post example, just like normal posts.',
      images: [
        require('@/assets/images/podone.png'),
        require('@/assets/images/podthree.png'),
      ],
    },
    {
      id: 's2',
      profileImg: require('@/assets/images/profile.png'),
      username: 'JOHNSON SARAH',
      handle: '@rahson',
      text: 'Another saved post, for testing.',
      images: [
        require('@/assets/images/podthree.png')
      ],
    }
  ]
};

const ProfileScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const insets = useSafeAreaInsets();

  const TAB_BAR_HEIGHT = 90 + (Platform.OS === 'ios' ? 20 : 10) + insets.bottom;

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
            username={profileData.username}
            bio={profileData.bio}
            followers={profileData.followers}
            following={profileData.following}
            likes={profileData.likes}
            profilePic={profileData.profilePic}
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
                <Text style={{ color: COLORS.grey, fontSize: 16, textAlign: 'center' }}>
                  No saved posts
                </Text>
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
