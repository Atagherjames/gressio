// components/community/CommunityList.tsx
import { Community, TopTab } from '@/.expo/types/screen';
import COLORS from '@/constants/colors';
import { profileData } from '@/constants/data';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  TextInput,
  View
} from 'react-native';
import ProfilePosts from '../ProfilePost';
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
  return (
    <ScrollView
      style={{ backgroundColor: COLORS.milky }}
      contentContainerStyle={{
        paddingBottom: tabBarHeight + 40,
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
             <ProfilePosts posts={profileData.posts} />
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
    // paddingVertical: 8,
    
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
    alignItems: 'center',
  },
  trendsText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    fontFamily: FONTS.opensan,
  },
  listWrapper: {
    gap: 12,
  },
});

export default CommunityList;
