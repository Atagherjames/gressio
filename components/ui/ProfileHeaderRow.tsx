import ProfileSettingIcon from '@/components/icons/ProfileSetting';
import SharedGradient from '@/components/ui/SharedGradient';
import { router, useSegments } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Svg, { Defs, Rect } from 'react-native-svg';
import ProfileSideMenu from '../ProfileSideMenu';

import HamburgerIcon from '@/assets/images/icons/hamburger.svg';
import COLORS from '@/constants/colors';
import { useTabStore } from '@/store/tabStore';
import { Ionicons } from '@expo/vector-icons';

interface ProfileHeaderRowProps {
  isOwnProfile?: boolean;
}

const ProfileHeaderRow: React.FC<ProfileHeaderRowProps> = ({ isOwnProfile = true }) => {
  const segments = useSegments();
  const { activeTab: storeActiveTab } = useTabStore();
  const isTabsSpaceScreen =
    segments.length === 2 &&
    segments[0] === "(tabs)" &&
    segments[1] === "space";

  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <View style={styles.headerRow}>
      {isTabsSpaceScreen && (
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <Svg width="100%" height="100%" preserveAspectRatio="none">
            <Defs>
              <SharedGradient id="spaceHeaderGrad" />
            </Defs>
            <Rect x="0" y="0" width="100%" height="100%" fill="url(#spaceHeaderGrad)" />
          </Svg>
        </View>
      )}

      {!isTabsSpaceScreen && (
        <TouchableOpacity onPress={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.navigate(`/(tabs)/${storeActiveTab}` as any);
          }
        }}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
      )}
      <View style={{ flex: 1 }} />
      <View style={{ position: 'relative' }}>
        {isTabsSpaceScreen ? (
          <TouchableOpacity onPress={() => router.navigate('/settings')}>
            <ProfileSettingIcon width={24} height={24} />
          </TouchableOpacity>
        ) : isOwnProfile ? (
          <TouchableOpacity onPress={() => setShowDropdown(prev => !prev)}>
            <HamburgerIcon width={24} height={24} />
          </TouchableOpacity>
        ) : null}

        {isOwnProfile && (
          <ProfileSideMenu
            isOpen={showDropdown}
            onClose={() => setShowDropdown(false)}
            onNavigate={(routeStr) => {
              setShowDropdown(false);
              router.navigate(routeStr as any);
            }}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 14,
    height: 44,
    backgroundColor: 'transparent',
    zIndex: 99,
    position: "absolute",
    top: 0,
    left: 0,
  },
});

export default ProfileHeaderRow;
