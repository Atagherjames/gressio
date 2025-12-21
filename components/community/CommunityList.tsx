// components/community/CommunityList.tsx
import { Community, TopTab } from '@/.expo/types/screen';
import Send from '@/assets/images/icons/send.svg';
import COLORS from '@/constants/colors';
import { profileData } from '@/constants/data';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import ProfilePosts from '../ProfilePost';
import CustomInput from '../ui/CustomInput';
import CommunityCard from './CommunityCard';


type Props = {
  activeTab: TopTab;
  data: Community[];
  tabBarHeight: number;
  onOpenCommunity: (id: string) => void;
};

const CommunityList: React.FC<Props> = ({
  activeTab,
  data,
  tabBarHeight,
  onOpenCommunity,
}) => {
  const [postText, setPostText] = useState('');

  const handleSendPost = () => {
    if (!postText.trim()) return;
    // do something with postText here
    setPostText('');
  };

  return (
    <ScrollView
      style={{ backgroundColor: COLORS.milky }}
      contentContainerStyle={{
        paddingBottom: tabBarHeight + 20,
        paddingTop: 16,
        paddingHorizontal: 16,
      }}
      showsVerticalScrollIndicator={false}
    >
      {activeTab !== 'trends' && (
        <View style={styles.searchWrapper}>
          <TextInput
            placeholder={
              activeTab === 'channels'
                ? 'Search Channels'
                : 'Search Community'
            }
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
          />
          <Ionicons
            name="search-outline"
            size={16}
            color={COLORS.primary}
            style={styles.searchIcon}
          />
        </View>
      )}

      {activeTab === 'trends' ? (
        <View style={styles.trendsWrapper}>
          {/* Top make-a-post area */}
          <View style={styles.composeBar}>
            <Image source={profileData.profilePic} style={{ width: 40, height: 40, borderRadius: 16, marginRight: 8, marginBottom: 10 }} />   

            <View style={{ flex: 1 }}>
              <CustomInput
                placeholder="Make a Public Post"
                value={postText}
                onChangeText={setPostText}
                keyboardType="default"
                secureTextEntry={false}
                style={{
                  marginBottom: 0,
                  borderRadius: 10,
                  paddingVertical: 10,
                  paddingHorizontal: 14,
                  backgroundColor: COLORS.white,
                  borderWidth: 2,
                  borderColor: COLORS.blue,
                  overflow: 'hidden',
                }}
                icon={
                  <TouchableOpacity onPress={handleSendPost}>
                    <Send width={20} height={20} />
                  </TouchableOpacity>
                }
              />
            </View>
          </View>

          {/* Feed posts */}
          <View style={{ marginHorizontal: -16 }}>
          <ProfilePosts posts={profileData.posts} />
          </View>
        </View>
      ) : (
        <View style={styles.listWrapper}>
          {data.map(item => (
            <CommunityCard
              key={item.id}
              community={item}
              onPress={() => onOpenCommunity(item.id)}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    borderWidth: 2,
    borderColor: COLORS.primary,
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#111827',
    fontFamily: FONTS.opensan,
  },
  searchIcon: {
    marginLeft: 8,
  },
  trendsWrapper: {
    marginTop: 24,
    width: '100%',
  },
  listWrapper: {
    gap: 12,
  },
  composeBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
});

export default CommunityList;
