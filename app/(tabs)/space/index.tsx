import DarkCardGrid from '@/components/DarkGridCard';
import MySpaceBarSection from '@/components/MySpaceBarSection';
import MySpaceHeader from '@/components/MySpaceHeader';
import ScreenWrapper from '@/components/ScreenWrapper';
import ProfileHeaderRow from '@/components/ui/ProfileHeaderRow';
import COLORS from '@/constants/colors';
import { useAuthStore } from '@/store/auth';
import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const TAB_BAR_HEIGHT = 40;

const Index = () => {
  const { user } = useAuthStore();

  const displayName = user?.firstName && user?.lastName
    ? `${user.firstName.toUpperCase()} ${user.lastName.toUpperCase()}`
    : (user?.username || 'STUDENT').toUpperCase();

  const profilePicSource = user?.profileImage
    ? { uri: user.profileImage }
    : require('@/assets/images/profile.png');

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <SafeAreaView style={{ flex: 1 }}>
        <ProfileHeaderRow />
        <ScrollView
          style={{ backgroundColor: COLORS.milky }}
          contentContainerStyle={{
            paddingBottom: TAB_BAR_HEIGHT,
            // paddingTop: 40,
          }}
          showsVerticalScrollIndicator={false}
        >
          <MySpaceHeader
            username={displayName}
            bio={user?.bio || 'Write a little about yourself'}
            followers={user?.followerCount || 0}
            following={user?.followingCount || 0}
            likes={user?.likeCount || 0}
            profilePic={profilePicSource}
          />
          <DarkCardGrid />
          <MySpaceBarSection />
        </ScrollView>
      </SafeAreaView>
    </ScreenWrapper>
  );
};


export default Index;
