import { ProfileHeaderProps } from "@/.expo/types/screen";
import Bio from "@/assets/images/icons/bio.svg";
import Call from "@/assets/images/icons/call.svg";
import Chat from "@/assets/images/icons/chat.svg";
import Family from "@/assets/images/icons/family.svg";
import COLORS from '@/constants/colors';
import { FONTS } from "@/constants/font";
import { formatStat } from '@/hooks/function';
import { router } from "expo-router";
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ICON_SIZE = 45; 

const MySpaceHeader: React.FC<ProfileHeaderProps> = ({
  username,
  bio,
  followers,
  following,
  likes,
  profilePic,
}) => {
  return (
    <View style={styles.container}>
      <Image source={profilePic} style={styles.avatar} />
      <Text style={styles.username}>{username}</Text>

      <View style={styles.bioRow}>
        <Text style={styles.bio}>{bio}</Text>
        <Bio width={13} height={13} style={styles.bioIcon} />
      </View>

      <View style={styles.stats}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{formatStat(followers)}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{formatStat(following)}</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{formatStat(likes)}</Text>
          <Text style={styles.statLabel}>Likes</Text>
        </View>
      </View>
      
      {/* Floating icons row */}
      <View style={styles.floatingIconRow}>
        <TouchableOpacity
          style={styles.iconCircle}
          onPress={() => router.push("/(tabs)/space/community")}
        >
          <Family width={22} height={22} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconCircle}
    onPress={() =>
            router.push({
              pathname: "/(tabs)/space/chats",
              params: { tab: "chats" },
            })
          }
        >
          <Chat width={22} height={22} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconCircle}
          onPress={() =>
            router.push({
              pathname: "/(tabs)/space/chats",
              params: { tab: "calls" },
            })
          }
        >
          <Call width={22} height={22} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    paddingTop: 12,
    paddingBottom: ICON_SIZE / 2 + 24,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: ICON_SIZE / 2,
    position: 'relative',
  },
  avatar: {
    width: 74,
    height: 74,
    borderRadius: 37,
    marginBottom: 6,
  },
  username: {
    fontFamily: FONTS.italic,
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
  },
  bioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bio: {
    color: COLORS.white,
    fontSize: 12,
    marginBottom: 6,
  },
  bioIcon: {
    marginLeft: 5,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 18,
    marginTop: 10,
  },
  statBox: {
    alignItems: 'center',
    width: 90,
  },
  statNumber: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 17,
  },
  statLabel: {
    color: COLORS.grey,
    fontSize: 11,
  },
  floatingIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -ICON_SIZE / 2,
    zIndex: 10,
  },
  iconCircle: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    borderRadius: ICON_SIZE / 2,
    backgroundColor: COLORS.red,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
    borderWidth: 2,
    borderColor: COLORS.white,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
    shadowRadius: 6,
    elevation: 4,
  },
});

export default MySpaceHeader;
