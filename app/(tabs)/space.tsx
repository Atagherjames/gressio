import DarkCardGrid from '@/components/DarkGridCard';
import MySpaceBarSection from '@/components/MySpaceBarSection';
import MySpaceHeader from '@/components/MySpaceHeader';
import ScreenWrapper from '@/components/ScreenWrapper';
import ProfileHeaderRow from '@/components/ui/ProfileHeaderRow';
import COLORS from '@/constants/colors';
import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const TAB_BAR_HEIGHT = 40;

const profileData = {
  username: 'JOHNSON SARAH',
  bio: 'Bio',
  followers: 267,
  following: 26700,
  likes: 206700,
  profilePic: require('@/assets/images/profile.png'),
 
}

const Index = () => {
  return (
     <ScreenWrapper bg={COLORS.milky}>
      <SafeAreaView style={{ flex: 1 }}>
        <ProfileHeaderRow />
        <ScrollView
          style={{ backgroundColor: COLORS.milky }}
          contentContainerStyle={{
            paddingBottom: TAB_BAR_HEIGHT,
          }}
          showsVerticalScrollIndicator={false}
        >
          <MySpaceHeader 
            username={profileData.username}
            bio={profileData.bio}
            followers={profileData.followers}
            following={profileData.following}
            likes={profileData.likes}
            profilePic={profileData.profilePic}
          />
          <DarkCardGrid />
          <MySpaceBarSection />
        </ScrollView>
      </SafeAreaView>
    </ScreenWrapper>
  );
};

// const styles = StyleSheet.create({
  
// });

export default Index;
