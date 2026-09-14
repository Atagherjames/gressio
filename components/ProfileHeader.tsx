import AppText from '@/components/ui/AppText';
import Avatar from '@/components/ui/Avatar';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { formatStat } from '@/hooks/function';
import { ProfileHeaderProps } from "@/types/screen";
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Defs, Rect } from 'react-native-svg';

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  username,
  bio,
  followers,
  following,
  likes,
  profilePic,
  isFollowing = false,
  isOwnProfile = false,
  onFollowToggle,
  onMessagePress,
}) => {
  return (
    <View style={styles.container}>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <SharedGradient id="profileHeaderGrad" />
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" rx="15" ry="15" fill="url(#profileHeaderGrad)" />
        </Svg>
      </View>
      <Avatar source={profilePic} size={74} style={styles.avatar} />
      <AppText style={styles.username}>{username}</AppText>
      <View style={styles.bioRow}>
        <AppText style={styles.bio}>{bio}</AppText>
      </View>
      <View style={styles.stats}>
        <View style={styles.statBox}>
          <AppText style={styles.statNumber}>{formatStat(followers)}</AppText>
          <AppText style={styles.statLabel}>Followers</AppText>
        </View>
        <View style={styles.statBox}>
          <AppText style={styles.statNumber}>{formatStat(following)}</AppText>
          <AppText style={styles.statLabel}>Following</AppText>
        </View>
        <View style={styles.statBox}>
          <AppText style={styles.statNumber}>{formatStat(likes)}</AppText>
          <AppText style={styles.statLabel}>Likes</AppText>
        </View>
      </View>
      {!isOwnProfile && (
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.messageBtn}
            onPress={onMessagePress || (() => router.navigate({ pathname: '/notification', params: { tab: 'message' } }))}
          >
            <AppText style={styles.btnMessageText}>MESSAGE</AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.followBtn}
            onPress={onFollowToggle}
          >
            <AppText style={styles.btnText}>{isFollowing ? 'FOLLOWING' : 'FOLLOW'}</AppText>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    paddingTop: 50,
    paddingBottom: 24,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 8,
    overflow: 'hidden',
  },
  avatar: { marginBottom: 6 },
  username: { color: COLORS.white, fontSize: 17, fontWeight: '700' },
  bioRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  bio: { color: COLORS.white, fontSize: 12, marginBottom: 6 },
  stats: { flexDirection: 'row', justifyContent: 'center', gap: 18, marginTop: 10 },
  statBox: { alignItems: 'center', width: 90 },
  statNumber: { color: COLORS.white, fontWeight: 'bold', fontSize: 17 },
  statLabel: { color: COLORS.grey, fontSize: 11 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 20 },
  messageBtn: { backgroundColor: '#BFC3FF', borderColor: "#BFC3FF", borderWidth: 1, borderRadius: 8, paddingVertical: 7, paddingHorizontal: 28 },
  followBtn: { backgroundColor: "#563CF9", borderRadius: 8, paddingVertical: 7, paddingHorizontal: 28 },
  btnText: { color: COLORS.white, fontWeight: '600' },
  btnMessageText: { color: "#312E3F", fontWeight: '600' }
});

export default ProfileHeader;
