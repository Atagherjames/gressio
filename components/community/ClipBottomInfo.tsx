import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { ClipBottomInfoProps } from '@/types/clips';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function ClipBottomInfo({
  item,
  currentUserId,
  isFollowing,
  onFollowToggle,
  bottomPadding = 0,
}: ClipBottomInfoProps) {
  const router = useRouter();

  const handleProfilePress = () => {
    if (item.author?.id) {
      router.navigate({ pathname: '/(tabs)/profile', params: { userId: item.author.id } });
    }
  };

  return (
    <View style={[styles.bottomInfo, { bottom: 20 + bottomPadding }]}>
      <View style={styles.authorRow}>
        <TouchableOpacity onPress={handleProfilePress}>
          {item.author?.profileImage ? (
            <Image source={{ uri: item.author.profileImage }} style={styles.authorAvatar} />
          ) : (
            <Ionicons name="person-circle" size={50} color={COLORS.white} />
          )}
        </TouchableOpacity>

        <View style={{ flex: 1 }}>
          <TouchableOpacity onPress={handleProfilePress}>
            <AppText style={styles.authorName}>
              {item.author?.username?.toUpperCase() ?? 'USER'}
            </AppText>
          </TouchableOpacity>
          {item.description ? (
            <AppText style={styles.caption} numberOfLines={2}>
              {item.description}
            </AppText>
          ) : null}
        </View>

        {currentUserId !== item.author?.id && (
          <TouchableOpacity
            style={styles.followBtn}
            onPress={() => {
              if (item.author?.username) {
                onFollowToggle(item.author.username);
              }
            }}
          >
            <AppText style={styles.followText}>{isFollowing ? 'FOLLOWING' : 'FOLLOW'}</AppText>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomInfo: {
    position: 'absolute',
    left: 16,
    right: 80,
    bottom: 40,
    zIndex: 20,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  authorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLORS.white,
  },
  authorName: {
    color: COLORS.white,
    fontFamily: 'Inter-Bold',
    fontSize: 15,
  },
  caption: {
    color: COLORS.white,
    fontSize: 13,
    marginTop: 4,
    opacity: 0.9,
  },
  followBtn: {
    backgroundColor: COLORS.tabIconActive,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  followText: {
    color: COLORS.black,
    fontSize: 11,

  },
});
