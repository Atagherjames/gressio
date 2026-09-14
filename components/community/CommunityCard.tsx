// components/community/CommunityCard.tsx
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { CommunityCardProps } from '@/types/screen';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

import Avatar from '@/components/ui/Avatar';

const CommunityCard: React.FC<CommunityCardProps> = ({ community, onPress, onJoin }) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.communityCard}
      activeOpacity={0.9}
      onPress={() => router.navigate(`/community/${community.id}` as any)}
    >
      {/* Avatar + flag */}
      <View style={styles.avatarOuter}>
        <View style={styles.avatarWrapper}>
          <Avatar
            source={community.avatar}
            size={AVATAR_SIZE}
          />
        </View>

        <Image
          source={community.coverImage || require('@/assets/images/Flag.png')}
          style={styles.flag}
          resizeMode="cover"
        />
      </View>

      <View style={styles.communityTextBlock}>
        <AppText style={styles.communityName} numberOfLines={1}>
          {community.name}
        </AppText>
        <AppText style={styles.communityMeta}>
          {community.members} {community.members === 1 ? 'member' : 'members'}
        </AppText>
      </View>

      {community.isJoined ? (
        <View style={[styles.joinButton, { backgroundColor: '#E5E7EB' }]}>
          <AppText style={[styles.joinButtonText, { color: '#6B7280' }]}>JOINED</AppText>
        </View>
      ) : (
        <TouchableOpacity style={styles.joinButton} onPress={onJoin}>
          <AppText style={styles.joinButtonText}>JOIN</AppText>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const AVATAR_SIZE = 50;

const styles = StyleSheet.create({
  communityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },

  avatarOuter: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    marginRight: 12,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarWrapper: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    overflow: 'hidden',
  },

  avatar: {
    width: '100%',
    height: '100%',
  },

  flag: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 4,
    bottom: -4,      // part outside
    right: -4,       // part outside
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  communityTextBlock: {
    flex: 1,
  },
  communityName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 3,
    fontFamily: FONTS.opensan,
  },
  communityMeta: {
    fontSize: 13,
    color: '#6B7280',
    fontFamily: FONTS.opensan,
  },
  joinButton: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: COLORS.blue,
  },
  joinButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: FONTS.opensan,
  },
});

export default CommunityCard;
