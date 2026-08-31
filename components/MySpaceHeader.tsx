import Call from "@/assets/images/icons/call.svg";
import Chat from "@/assets/images/icons/chat.svg";
import Family from "@/assets/images/icons/family.svg";
import ComingSoonModal from '@/components/ComingSoonModal';
import AppText from '@/components/ui/AppText';
import Avatar from '@/components/ui/Avatar';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { FONTS } from "@/constants/font";
import { formatStat } from '@/hooks/function';
import { ProfileHeaderProps } from "@/types/screen";
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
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
  const [comingSoonVisible, setComingSoonVisible] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState('');

  const handleOpenComingSoon = (featureName: string) => {
    setSelectedFeature(featureName);
    setComingSoonVisible(true);
  };

  return (
    <View style={styles.outerContainer}>
      <View style={styles.gradientArea}>
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <Svg width="100%" height="100%" preserveAspectRatio="none">
            <Defs>
              <SharedGradient id="mySpaceHeaderGrad" />
            </Defs>
            <Rect x="0" y="0" width="100%" height="100%" rx="15" ry="15" fill="url(#mySpaceHeaderGrad)" />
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
      </View>

      <View style={styles.floatingIconRow}>
        <TouchableOpacity
          style={styles.iconCircle}
          activeOpacity={0.8}
          onPress={() => handleOpenComingSoon('Community')}
        >
          <Family width={22} height={22} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconCircle}
          activeOpacity={0.8}
          onPress={() => handleOpenComingSoon('Chat')}
        >
          <Chat width={22} height={22} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconCircle}
          activeOpacity={0.8}
          onPress={() => handleOpenComingSoon('Calls')}
        >
          <Call width={22} height={22} />
        </TouchableOpacity>
      </View>

      <ComingSoonModal
        visible={comingSoonVisible}
        onClose={() => setComingSoonVisible(false)}
        title={selectedFeature}
      />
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
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    paddingTop: 50,
    paddingBottom: 42,
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },
  avatar: {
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
    marginTop: 8,
    marginBottom: 6,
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
