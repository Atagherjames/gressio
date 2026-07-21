// components/community/CommunitySideMenu.tsx
import ChatBubble from "@/assets/images/icons/chatbubble.svg";
import Home from "@/assets/images/icons/home.svg";
import Profilesetting from "@/assets/images/icons/prosetting.svg";
import Setting from "@/assets/images/icons/setting.svg";
import Story from "@/assets/images/icons/story.svg";
import { FONTS } from "@/constants/font";
import React from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import AppText from '@/components/ui/AppText';

const { width } = Dimensions.get("window");
const MENU_WIDTH = width * 0.7;

type Props = {
  isOpen: boolean;
  menuAnim: Animated.Value;
  onClose: () => void;
  onNavigate: (route: string) => void;
};

const MENU_ITEMS = [
  { label: "Home", route: "/community", Icon: Home },
  { label: "Discover", route: "/community/discover", Icon: Profilesetting },
  { label: "Story", route: "/community/story", Icon: Story },
  { label: "Profile", route: "/community/profile", Icon: Setting },
  { label: "Chats", route: "/community/chats", Icon: ChatBubble },
  { label: "Settings", route: "/community/settings", Icon: Setting },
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
        <View style={styles.sideMenuHeader} />

        <View style={styles.itemsContainer}>
          {MENU_ITEMS.map(item => {
            const Icon = item.Icon;
            return (
              <TouchableOpacity
                key={item.route}
                style={styles.sideMenuItem}
                onPress={() => onNavigate(item.route)}
              >
                <AppText style={styles.sideMenuText}>{item.label}</AppText>
                <Icon width={20} height={20} />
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
    backgroundColor: "#C7C5FF",
  },
  sideMenuHeader: {
    height: 80,
  },
  itemsContainer: {
    paddingTop: 8,
  },
  sideMenuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: H_PADDING, 
    height: 48,
    borderRadius: 0,             
    backgroundColor: "#00000066",
    marginBottom: 8,              
  },
  sideMenuText: {
    fontSize: 14,
    color: "#312E3F",
    fontFamily: FONTS.opensan,
  },
  sideMenuFooter: {
    flex: 1,
  },
});

export default CommunitySideMenu;
