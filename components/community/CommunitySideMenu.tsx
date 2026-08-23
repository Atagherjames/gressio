import Chat from "@/assets/images/icons/chatbubble.svg";
import Home from "@/assets/images/icons/home.svg";
import Profile from "@/assets/images/icons/profile.svg";
import Setting from "@/assets/images/icons/setting.svg";
import Story from "@/assets/images/icons/story.svg";
import AppText from '@/components/ui/AppText';
import SharedGradient from '@/components/ui/SharedGradient';
import { FONTS } from "@/constants/font";
import React from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, { Defs, Rect } from 'react-native-svg';

const { width } = Dimensions.get("window");
const MENU_WIDTH = width * 0.7;

type Props = {
  isOpen: boolean;
  menuAnim: Animated.Value;
  onClose: () => void;
  onNavigate: (route: string) => void;
};

const MENU_ITEMS = [
  { label: "Discover", route: "/(tabs)", Icon: Home },
  { label: "Story", route: "/community/story", Icon: Story },
  { label: "Profile", route: "/(tabs)/profile", Icon: Profile },
  { label: "Chats", route: "/community/chats", Icon: Chat },
  { label: "Settings", route: "/(tabs)/space/settings", Icon: Setting },
];

const CommunitySideMenu: React.FC<Props> = ({
  isOpen,
  menuAnim,
  onClose,
  onNavigate,
}) => {
  return (
    <>
      {isOpen && (
        <TouchableOpacity
          activeOpacity={1}
          style={styles.menuOverlay}
          onPress={onClose}
        />
      )}

      <Animated.View style={[styles.sideMenu, { left: menuAnim }]}>
        <View style={StyleSheet.absoluteFill}>
          <Svg width="100%" height="100%" preserveAspectRatio="none">
            <Defs>
              <SharedGradient id="sideMenuGrad" />
            </Defs>
            <Rect x="0" y="0" width="100%" height="100%" fill="url(#sideMenuGrad)" />
          </Svg>
        </View>

        <View style={styles.sideMenuHeader} />

        <View style={styles.itemsContainer}>
          {MENU_ITEMS.map(item => {
            const Icon = item.Icon;
            return (
              <TouchableOpacity
                key={item.route}
                style={styles.sideMenuItem}
                activeOpacity={0.8}
                onPress={() => onNavigate(item.route)}
              >
                <AppText style={styles.sideMenuText}>{item.label}</AppText>
                <Icon width={24} height={24} fill="#000" />
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.sideMenuFooter} />
      </Animated.View>
    </>
  );
};

const H_PADDING = 24;

const styles = StyleSheet.create({
  menuOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(15, 23, 42, 0.5)",
  },
  sideMenu: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: MENU_WIDTH,
    backgroundColor: "#111827",
    overflow: "hidden",
  },
  sideMenuHeader: {
    height: 80,
  },
  itemsContainer: {
    paddingHorizontal: H_PADDING,
    paddingTop: 8,
  },
  sideMenuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    height: 52,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sideMenuText: {
    fontSize: 16,
    color: "#000000",
    fontFamily: FONTS.opensan,
  },
  sideMenuFooter: {
    flex: 1,
  },
});

export default CommunitySideMenu;
