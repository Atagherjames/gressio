import Call from "@/assets/images/icons/call.svg";
import Chat from "@/assets/images/icons/chat.svg";
import Family from "@/assets/images/icons/family.svg";
import AppText from '@/components/ui/AppText';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { FONTS } from "@/constants/font";
import { formatStat } from '@/hooks/function';
import { ProfileHeaderProps } from "@/types/screen";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Defs, Rect } from 'react-native-svg';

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
    <View style={styles.outerContainer}>
      <View style={styles.gradientArea}>
        <View style={StyleSheet.absoluteFill}>
          <Svg width="100%" height="100%" preserveAspectRatio="none" style={styles.svgBackground}>
            <Defs>
              <SharedGradient id="profileHeaderGrad" />
            </Defs>
            <Rect x="0" y="0" width="100%" height="100%" fill="url(#profileHeaderGrad)" />
          </Svg>
        </View>
        {profilePic ? (<Image source={profilePic} style={styles.avatar} />) : (<Ionicons name="person-circle" size={74} color={COLORS.white} style={styles.avatar} />)}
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
      </View>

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
  outerContainer: {
    width: '100%',
    marginBottom: ICON_SIZE / 2,
  },
  gradientArea: {
    width: '100%',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    paddingTop: 50,
    paddingBottom: 24,
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },
  svgBackground: {
    borderRadius: 15,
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
    paddingHorizontal: 20,
  },
  bio: {
    color: COLORS.white,
    fontSize: 12,
    marginBottom: 6,
    textAlign: 'center',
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
    marginTop: -ICON_SIZE / 2,
    zIndex: 10,
    height: ICON_SIZE,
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
