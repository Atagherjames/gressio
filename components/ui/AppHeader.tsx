import { AppHeaderProps } from "@/.expo/types/screen";
import COLORS from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const AppHeader: React.FC<AppHeaderProps> = ({ title, right,  backgroundColor, titleColor }) => {
  const navigation = useNavigation();

  return (
    <View style={[styles.headerRow, { backgroundColor: backgroundColor || COLORS.primary }]}>
      {/* Left: always back icon */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={22} color={backgroundColor ? COLORS.black : COLORS.white} />
      </TouchableOpacity>

      {/* Center: title */}
      <View style={styles.centerContainer}>
        {title && <Text style={[styles.headerTitle, { color: titleColor || COLORS.white }]}>{title}</Text>}
      </View>

      {/* Right: optional */}
      <View style={styles.rightContainer}>
        {right ?? null}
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
    backgroundColor: COLORS.primary,
    zIndex: 99,
    position: "absolute",
    top: 0,
    left: 0,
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
  },
});

export default AppHeader;
