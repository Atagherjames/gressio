import AppText from '@/components/ui/AppText';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from "@/constants/colors";
import { FONTS } from "@/constants/font";
import { AppHeaderProps } from "@/types/screen";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Svg, { Defs, Rect } from 'react-native-svg';

const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  right,
  backgroundColor,
  titleColor,
  left,
  showBack = true,
  isGradient,
  rightContainerStyle,
}) => {
  const navigation = useNavigation();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      navigation.goBack();
    }
  };

  const defaultLeft = showBack ? (
    <TouchableOpacity onPress={handleBack} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
      <Ionicons
        name="arrow-back"
        size={22}
        color={titleColor || (backgroundColor && backgroundColor !== 'transparent' && !isGradient ? COLORS.black : COLORS.white)}
      />
    </TouchableOpacity>
  ) : null;

  return (
    <View
      style={[
        styles.headerRow,
        { backgroundColor: isGradient ? 'transparent' : (backgroundColor || COLORS.primary) },
      ]}
    >
      {isGradient && (
        <View style={StyleSheet.absoluteFill}>
          <Svg width="100%" height="100%" preserveAspectRatio="none">
            <Defs>
              <SharedGradient id="headerGrad" />
            </Defs>
            <Rect x="0" y="0" width="100%" height="100%" fill="url(#headerGrad)" />
          </Svg>
        </View>
      )}

      {/* Left: custom if provided, else default back icon */}
      <View style={styles.leftContainer}>
        {left !== undefined ? left : defaultLeft}
      </View>

      {/* Center: title */}
      <View style={styles.centerContainer}>
        {title && (
          <AppText
            style={[
              styles.headerTitle,
              { color: titleColor || COLORS.white },
            ]}
          >
            {title}
          </AppText>
        )}
      </View>

      {/* Right: optional */}
      <View style={[styles.rightContainer, rightContainerStyle]}>{right ?? null}</View>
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
  leftContainer: {
    width: 40,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  centerContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  rightContainer: {
    width: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: FONTS.opensan,
  },
});

export default AppHeader;
