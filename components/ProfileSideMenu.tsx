import { FONTS } from "@/constants/font";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  View,
  Modal,
} from "react-native";
import AppText from '@/components/ui/AppText';
import COLORS from "@/constants/colors";
import Svg, { Defs, Rect } from 'react-native-svg';
import SharedGradient from '@/components/ui/SharedGradient';

const { width } = Dimensions.get("window");
const MENU_WIDTH = width * 0.6;

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
};

const ProfileSideMenu: React.FC<Props> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const slideAnim = useRef(new Animated.Value(MENU_WIDTH)).current;
  const [isRendered, setIsRendered] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: MENU_WIDTH,
        duration: 250,
        useNativeDriver: true,
      }).start(() => setIsRendered(false));
    }
  }, [isOpen]);

  if (!isRendered) return null;

  return (
    <Modal
      transparent
      visible={isRendered}
      onRequestClose={onClose}
      animationType="none"
    >
      <View style={StyleSheet.absoluteFill}>
        {isOpen && (
          <TouchableOpacity
            activeOpacity={1}
            style={styles.menuOverlay}
            onPress={onClose}
          />
        )}

        <Animated.View style={[styles.sideMenu, { transform: [{ translateX: slideAnim }] }]}>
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
            <TouchableOpacity onPress={() => onNavigate('/(tabs)/edit-profile')} style={styles.editBtn}>
              <AppText style={styles.editBtnText}>EDIT PROFILE</AppText>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  menuOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(15, 23, 42, 0.4)",
    zIndex: 1000,
  },
  sideMenu: {
    position: "absolute",
    top: 44, // below the header
    right: 0,
    width: MENU_WIDTH,
    zIndex: 1001,
    shadowColor: COLORS.black,
    shadowOffset: { width: -2, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 5,
    paddingBottom: 24,
  },
  sideMenuHeader: {
    height: 16,
  },
  itemsContainer: {
    paddingTop: 8,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  editBtn: {
    backgroundColor: COLORS.blueLighter,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    width: '100%',
    alignItems: 'center',
  },
  editBtnText: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 14,
    fontFamily: FONTS.opensan,
    letterSpacing: 0.5,
  },
});

export default ProfileSideMenu;
