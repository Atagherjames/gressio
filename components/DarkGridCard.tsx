import Chats from "@/assets/images/icons/chats.svg";
import Double from "@/assets/images/icons/double.svg";
import Study from "@/assets/images/icons/study.svg";
import COLORS from "@/constants/colors";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import AppText from '@/components/ui/AppText';


const gridCards = [
  { label: 'Finished Course', icon: <Double width={25} height={25} /> },
  { label: 'Unfinished Course', icon: <Double width={25} height={25} /> },
  { label: 'Chat', icon: <Chats width={25} height={25} /> },
  { label: 'Task / Events', icon: <Double width={25} height={25} /> },
  { label: 'Study AI', icon: <Study width={25} height={25} /> },
  { label: 'Downloads', icon: <Double width={25} height={25} /> },
];

const DarkCardGrid = () => (
  <View style={styles.gridSection}>
    {gridCards.map((item, idx) => (
      <TouchableOpacity
        key={item.label}
        style={styles.gridCard}
        activeOpacity={0.8}
        onPress={() => {
          idx == 5 && router.push('/space/downloads') || idx==4 && router.push('/space/studyai')|| idx==3 && router.push('/space/notes');
        }}
      >
        {item.icon}
        <AppText style={styles.gridLabel}>{item.label}</AppText>
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  gridSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 10,
    paddingHorizontal: 24, 
  },
  gridCard: {
    width: 95, 
    height: 73,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    paddingVertical: 12, 
    elevation: 2,
  },
  gridLabel: {
    color: COLORS.white,
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 12, 
    marginTop: 6,
  },
});

export default DarkCardGrid;
