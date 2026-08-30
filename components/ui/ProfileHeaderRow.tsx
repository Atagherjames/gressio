
import ProfileSettingIcon from '@/components/icons/ProfileSetting';
import SharedGradient from '@/components/ui/SharedGradient';
import { useNavigation } from "@react-navigation/native";
import { router, useSegments } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Svg, { Defs, Rect } from 'react-native-svg';
import ProfileSideMenu from '../ProfileSideMenu';

import COLORS from '@/constants/colors';
import { useTabStore } from '@/store/tabStore';
import { Ionicons } from '@expo/vector-icons';

const ProfileHeaderRow: React.FC = () => {
  const navigation = useNavigation();
  const segments = useSegments();
  const { activeTab: storeActiveTab } = useTabStore();
  const isTabsSpaceScreen =
    segments.length === 2 &&
    segments[0] === "(tabs)" &&
    segments[1] === "space";

  const [showDropdown, setShowDropdown] = useState(false);

  const handleEditProfile = () => {
    setShowDropdown(false);
    router.push('/(tabs)/edit-profile');
  };

  return (
    <View style={styles.headerRow}>
      <View style={StyleSheet.absoluteFill}>
        <Svg width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <SharedGradient id="profileHeaderGrad" />
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#profileHeaderGrad)" />
        </Svg>
      </View>

      {!isTabsSpaceScreen && (
        <TouchableOpacity onPress={() => {
          router.navigate(`/(tabs)/${storeActiveTab}` as any);
        }}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
      )}
      <View style={{ flex: 1 }} />
      <View style={{ position: 'relative' }}>
        <TouchableOpacity onPress={() => {
          if (!isTabsSpaceScreen) {
            setShowDropdown(prev => !prev);
          } else {
            router.push('/space/settings');
          }
        }}>
          {isTabsSpaceScreen
            ? <ProfileSettingIcon width={24} height={24} />
            : ""
          }
        </TouchableOpacity>

        <ProfileSideMenu
          isOpen={showDropdown}
          onClose={() => setShowDropdown(false)}
          onNavigate={(routeStr) => {
            setShowDropdown(false);
            router.push(routeStr as any);
          }}
        />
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
