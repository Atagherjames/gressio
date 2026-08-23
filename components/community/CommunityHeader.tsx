import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { formatNumber } from '@/utils/format';

const { width } = Dimensions.get('window');

interface CommunityHeaderProps {
  community: any;
  isJoining: boolean;
  onJoin: () => void;
}

const CommunityHeader: React.FC<CommunityHeaderProps> = ({ community, isJoining, onJoin }) => {
  if (!community) return null;

  return (
    <View style={styles.headerContainer}>
      <View style={styles.coverImageContainer}>
        {community.coverImage ? (
          <Image source={{ uri: community.coverImage }} style={styles.coverImage} />
        ) : (
          <View style={styles.coverPlaceholder} />
        )}
      </View>

      <View style={styles.infoContainer}>
        <Image
          source={community.avatarUrl ? { uri: community.avatarUrl } : require('@/assets/images/Avatar.png')}
          style={styles.avatar}
        />
        <View style={styles.titleRow}>
          <View style={{ flex: 1 }}>
            <AppText style={styles.name} numberOfLines={1}>{community.name}</AppText>
            <AppText style={styles.memberCount}>{formatNumber(community.memberCount)} {community.memberCount === 1 ? 'Member' : 'Members'}</AppText>
          </View>
          <TouchableOpacity
            style={[styles.joinBtn, community.isJoined && styles.joinedBtn]}
            onPress={onJoin}
            disabled={community.isJoined || isJoining}
          >
            <AppText style={[styles.joinBtnText, community.isJoined && styles.joinedBtnText]}>
              {community.isJoined ? 'Joined' : 'Join'}
            </AppText>
          </TouchableOpacity>
        </View>
        {community.description ? (
          <AppText style={styles.description}>{community.description}</AppText>
        ) : null}
      </View>
    </View>
  );
};

export default CommunityHeader;

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: COLORS.white,
    paddingBottom: 16,
  },
  coverImageContainer: {
    width: width,
    height: width * (9 / 16),
    backgroundColor: COLORS.greyLight,
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  coverPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.greyLight,
  },
  infoContainer: {
    paddingHorizontal: 16,
    marginTop: -40,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: COLORS.white,
    backgroundColor: COLORS.greyLight,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.black,
  },
  memberCount: {
    fontSize: 14,
    color: COLORS.greyDark,
    marginTop: 4,
  },
  joinBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  joinedBtn: {
    backgroundColor: COLORS.greyLight,
  },
  joinBtnText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 14,
  },
  joinedBtnText: {
    color: COLORS.greyDark,
  },
  description: {
    fontSize: 15,
    color: COLORS.greyDark,
    marginTop: 16,
    lineHeight: 22,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.greyLight,
    marginTop: 16,
  },
});
