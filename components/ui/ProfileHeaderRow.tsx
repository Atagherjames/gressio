import Hamburger from "@/assets/images/icons/hamburger.svg";
import ProfileSettingIcon from "../icons/ProfileSetting";

import COLORS from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useSegments } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

const ProfileHeaderRow: React.FC = () => {
  const navigation = useNavigation();
  const segments = useSegments();
  const isTabsSpaceScreen =
    segments.length === 2 &&
    segments[0] === "(tabs)" &&
    segments[1] === "space";

  return (
    <View style={styles.headerRow}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={22} color={COLORS.white} />
      </TouchableOpacity>
      <View style={{ flex: 1 }} />
      <TouchableOpacity>
        {isTabsSpaceScreen
          ? <ProfileSettingIcon width={24} height={24} />
          : <Hamburger width={24} height={24} />
        }
      </TouchableOpacity>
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
    backgroundColor: COLORS.primary,
    zIndex: 99,
    position: "absolute",
    top: 0,
    left: 0,
  },
});

export default ProfileHeaderRow;
