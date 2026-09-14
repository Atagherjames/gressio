import CaretDown from '@/assets/images/icons/caretdown.svg';
import Folder from '@/assets/images/icons/file.svg';
import COLORS from '@/constants/colors';
import { router } from "expo-router";
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';


const cards = [
  { label: 'Personal Note', color: COLORS.yellow },
  { label: 'Task & Event', color: COLORS.yellow },
  { label: 'Time Table', color: COLORS.tabColor },
];

const MySpaceBarSection = () => (
  <View style={styles.container}>
    {cards.map((card, idx) => (
      <TouchableOpacity 
        key={card.label} 
        style={styles.bar} 
        activeOpacity={0.85} 
        onPress={() => {
          if (idx === 0) router.navigate('/space/notes');
          if (idx === 1) router.navigate('/space/add-event');
          if (idx === 2) router.navigate('/space/timetable');
        }}
      >
        <View style={[styles.iconContainer, { backgroundColor: card.color }]}>
          <Folder width={22} height={22} />
        </View>
        <View style={styles.textContainer}>
          <AppText style={styles.title}>{card.label}</AppText>
        </View>
        <CaretDown width={12} height={12} style={styles.caret} />
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginTop: 18,
    marginBottom: 30,
    paddingHorizontal: 14,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginBottom: 12,
    height: 50,
    borderRadius: 10,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
  },
  iconContainer: {
    width: 48,
    height: "100%",
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: '#666666',
    fontSize: 16,
    fontWeight: '500',
  },
  caret: {
    marginRight: 20,
  },
});

export default MySpaceBarSection;