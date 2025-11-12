import ProfileClips from '@/components/ProfileClip';
import ProfileHeader from '@/components/ProfileHeader';
import ProfilePosts from '@/components/ProfilePost';
import ProfileTabs from '@/components/ProfileTabs';
import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const TABS = ['ALL', 'POST', 'CLIP', 'SAVED'];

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

  return (
    <ScreenWrapper bg={COLORS.primary}>
      {/* Profile header is now fixed */}
      <View style={styles.profileCard}>
        <ProfileHeader {...profileData} />
      </View>
      <View style={styles.milkySection}>
        <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} tabs={TABS} />
        {activeTab === 'ALL' ? (
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
          >
            <ProfileClips clips={profileData.clips} />
            <ProfilePosts posts={profileData.posts} />
          </ScrollView>
        ) : activeTab === 'CLIP' ? (
          <ProfileClips clips={profileData.clips} grid />
        ) : activeTab === 'POST' ? (
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
          >
            <ProfilePosts posts={profileData.posts} />
          </ScrollView>
        ) : activeTab === 'SAVED' ? (
          profileData.saved && profileData.saved.length > 0 ? (
            <ScrollView
              contentContainerStyle={{ flexGrow: 1 }}
              showsVerticalScrollIndicator={false}
            >
              <ProfilePosts posts={profileData.saved} />
            </ScrollView>
          ) : (
            <View style={{ paddingVertical: 40 }}>
              <Text style={{ color: COLORS.grey, fontSize: 16, textAlign: "center" }}>No saved posts</Text>
            </View>
          )
        ) : null}
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 14, 
    borderBottomRightRadius: 14, 
    paddingTop: 18,
    paddingBottom: 18,
    zIndex: 2,
  },
  milkySection: {
    flex: 1,
    backgroundColor: COLORS.milky,
    marginTop: -3, 
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    zIndex: 1,
    minHeight: '87%',
  },
});

export default ProfileScreen;












