import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { Feather, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const TASKS = [
  { text: 'Visit a friend', time: '3:00 PM' },
  { text: 'Visit a friend', time: '3:00 PM' },
  { text: 'Visit a friend', time: '3:00 PM' },
  { text: 'Visit a friend', time: '3:00 PM' },
];

const BUTTONS = [
  { label: 'LEARN DECK', icon: <MaterialIcons name="menu-book" size={32} color="#fff" />, color: COLORS.secondary },
  { label: 'CAMPUS GIST', icon: <FontAwesome5 name="newspaper" size={28} color="#fff" />, color: COLORS.secondary },
  { label: 'MY SPACE', icon: <MaterialIcons name="person" size={32} color="#fff" />, color: COLORS.primary },
  { label: 'CLIP', icon: <Feather name="play-circle" size={28} color="#fff" />, color: COLORS.primary },
  { label: 'COMMUNITY', icon: <MaterialIcons name="groups" size={32} color="#fff" />, color: COLORS.secondary },
  { label: 'OPPORTUNITY', icon: <MaterialIcons name="emoji-events" size={32} color="#fff" />, color: COLORS.secondary },
];

export default function Index() {
  return (
    <ScreenWrapper bg="#EEF0FF">
      {/* Sticky header bar */}
      <View style={styles.headerBar}>
        <View style={styles.row}>
          <FontAwesome5 name="user-alt" size={20} color={COLORS.primary} />
          <Text style={styles.headerTitle}>HI! Login</Text>
        </View>
        <Feather name="settings" size={24} color={COLORS.primary} />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.reminderSection}>
          <View style={{ flex: 2 }}>
            <Text style={styles.reminderTitle}>Task Reminder</Text>
            {TASKS.map((task, idx) => (
              <View key={idx} style={styles.taskRow}>
                <MaterialIcons name="radio-button-unchecked" size={20} color={COLORS.primary} />
                <Text style={styles.taskText}>{task.text}</Text>
                <Text style={styles.taskTime}>{task.time}</Text>
              </View>
            ))}
          </View>
          <View style={styles.quoteSection}>
            <Text style={styles.timeText}>2:37</Text>
            <Text style={styles.quoteTitle}>Quote</Text>
            <Text style={styles.quoteText}>
              "Success is not final, failure is not fatal: it is the courage to continue that counts."
            </Text>
            <Text style={styles.quoteAuthor}>- Winston S. Churchill</Text>
          </View>
        </View>

        <View style={styles.gridContainer}>
          {BUTTONS.map((btn, idx) => (
            <TouchableOpacity key={idx} style={[styles.gridButton, { backgroundColor: btn.color }]}>
              {btn.icon}
              <Text style={styles.gridLabel}>{btn.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.bottomBtn}>
          <Text style={styles.bottomBtnText}>LOGIN / SIGN UP</Text>
        </TouchableOpacity>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EEF0FF" },
  headerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 14,
    paddingBottom: 4,
    backgroundColor: "#EEF0FF",
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: {
    marginLeft: 10,
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  reminderSection: {
    flexDirection: 'row',
    padding: 8,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginHorizontal: 10,
    marginBottom: 12,
    elevation: 2,
    shadowColor: COLORS.primary,
  },
  reminderTitle: { fontWeight: 'bold', color: COLORS.secondary, marginBottom: 6 },
  taskRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 3 },
  taskText: { marginLeft: 6, color: COLORS.primary, flex: 1, fontSize: 13 },
  taskTime: { color: COLORS.primary, fontWeight: '700', fontSize: 13 },
  quoteSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 2,
    borderColor: COLORS.secondary,
    paddingLeft: 7,
  },
  timeText: { fontSize: 22, fontWeight: 'bold', color: COLORS.secondary },
  quoteTitle: { marginTop: 3, fontSize: 11, fontWeight: 'bold', color: COLORS.primary },
  quoteText: { fontSize: 11, color: COLORS.primary, fontStyle: 'italic', textAlign: 'center' },
  quoteAuthor: { fontSize: 9, color: COLORS.secondary, marginTop: 1 },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginHorizontal: 8,
    marginBottom: 20,
  },
  gridButton: {
    width: '42%',
    aspectRatio: 1,
    margin: 8,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  gridLabel: {
    marginTop: 8,
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
    textAlign: 'center',
  },
  bottomBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    margin: 16,
  },
  bottomBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
});
