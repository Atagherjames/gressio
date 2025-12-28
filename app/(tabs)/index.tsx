import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import Checkbox from 'expo-checkbox';
import { Href, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import ScreenWrapper from '@/components/ScreenWrapper';
// SVG imports
import Book from '@/assets/images/icons/book.svg';
import Gist from '@/assets/images/icons/gist.svg';
import Heart from '@/assets/images/icons/heart.svg';
import People from '@/assets/images/icons/people.svg';
import Play from '@/assets/images/icons/play.svg';
import Speaker from '@/assets/images/icons/speaker.svg';
import { Route } from 'expo-router';

const TASKS = [
  { text: 'Visit a Friend' },
  { text: 'Item 2' },
  { text: 'Item 3' },
  { text: 'Item 4' },
];

const NOTIFICATIONS = [
  '2 new followers',
  'new course upload',
  '10 new messages',
  '1 comment',
  '3 unfinished course',
  '3 unfinished course',
  '3 unfinished course',
];


const route: Route = "/(advert)/main"

const BUTTONS = [
  { label: 'MATERIALS', icon: <Book height={28} width={28} color="#fff" />, route: '/(tabs)/material' },
  { label: 'CAMPUS GIST', icon: <Gist height={28} width={28} color="#fff" />, route: '/' },
  { label: 'MY SPACE', icon: <Heart height={28} width={28} color="#fff" />, route: '/(tabs)/space' },
  { label: 'CLIPS', icon: <Play height={28} width={28} color="#fff" /> , route: '/'},
  { label: 'COMMUNITY', icon: <People height={28} width={28} color="#fff" /> , route: '/(tabs)/space/community' },
  { label: 'MARKET PLACE', icon: <Speaker height={28} width={28} color="#fff" />, route: '/(advert)/main2' },
];

export default function Dashboard() {
  const router = useRouter();

  const [checkedTasks, setCheckedTasks] = useState(
    TASKS.map(() => false)
  );

  const toggleTask = (index: number) => {
    setCheckedTasks(prev =>
      prev.map((v, i) => (i === index ? !v : v))
    );
  };

  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      {/* Header */}
      <View style={styles.headerBar}>
        <TouchableOpacity style={styles.row} activeOpacity={0.8}>
          <MaterialIcons name="account-circle" size={28} color={COLORS.primary} />
          <Text style={styles.headerTitle}>HI! Sarah</Text>
        </TouchableOpacity>
        <Feather name="settings" size={24} color={COLORS.primary} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Reminder + Notification card */}
        <View style={styles.topCardWrapper}>
          {/* REMINDER COLUMN */}
          <View style={styles.reminderSection}>
            <Text style={styles.reminderTitle}>REMINDER</Text>

            {TASKS.map((task, idx) => (
              <View key={idx} style={styles.reminderItem}>
                <Checkbox
                  style={styles.checkbox}
                  value={checkedTasks[idx]}
                  onValueChange={() => toggleTask(idx)}
                  color={checkedTasks[idx] ? '#9EA8FF' : undefined}
                />
                <Text style={styles.reminderItemText}>{task.text}</Text>
              </View>
            ))}
          </View>

          {/* VERTICAL DIVIDER */}
          <View style={styles.verticalDivider} />

          {/* NOTIFICATION COLUMN */}
         <View style={styles.notificationSection}>
  {/* white title bar, centered text */}
  <View style={styles.notificationTitleContainer}>
    <Text style={styles.notificationTitle}>NOTIFICATION</Text>
  </View>

  {/* bordered message container */}
  <View style={styles.notificationList}>
    {NOTIFICATIONS.map((item, idx) => (
      <Text key={idx} style={styles.notificationText}>
        • {item}
      </Text>
    ))}
  </View>
</View>

        </View>

        {/* Main buttons */}
        <View style={styles.buttonGrid}>
          {BUTTONS.map((btn, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.gridBtn}
              onPress={() => {  if (btn.route) {
                                        router.push(btn.route as Href);
                                      }}}
              activeOpacity={0.85}

            >
              {btn.icon}
              <Text style={styles.mainBtnText}>{btn.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const CARD_BG = '#111321';

const styles = StyleSheet.create({
  headerBar: {
    backgroundColor: COLORS.milky,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    paddingHorizontal: 14,
    paddingBottom: 10,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: {
    marginLeft: 10,
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: 'bold',
  },

  topCardWrapper: {
    flexDirection: 'row',
    backgroundColor: CARD_BG,
    marginTop: 4,
    marginBottom: 18,
    paddingVertical: 12,
    paddingHorizontal: 10,
  },

  /* REMINDER (left) */
  reminderSection: {
    flex: 1,
    alignItems: 'center',       
  },
  reminderTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 10,
    textAlign: 'center',
    fontFamily: FONTS.opensan,
  },
  reminderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "#EEF0FF",
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginBottom: 6,
    width: '100%',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#C8C5CB',
    marginRight: 8,
  },
  reminderItemText: {
    color: "#180E25",
    fontSize: 11,
    fontFamily: FONTS.opensan,
  },

  /* VERTICAL DIVIDER */
  verticalDivider: {
    width: 1,
    backgroundColor: COLORS.grey,
    marginHorizontal: 10,
  },

 

  notificationSection: {
    flex: 1,
  },

  // white bar with centered title
  notificationTitleContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    paddingVertical: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationTitle: {
    color: '#111321',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
    textAlign: 'center',
  },

  // bordered container for list
  notificationList: {
    borderWidth: 1,
    borderColor: '#4A4F6C',
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  notificationText: {
    color: '#D6D7F5',
    fontSize: 12,
    marginBottom: 2,
    fontFamily: FONTS.opensan,

  },



  /* main buttons */
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 10,
    paddingHorizontal: 14,
  },
  gridBtn: {
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    marginHorizontal: 10,
    elevation: 2,
    shadowColor: COLORS.primary,
    width: '38%',
    aspectRatio: 1,
    backgroundColor: CARD_BG,
  },
  mainBtnText: {
    marginTop: 10,
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
    letterSpacing: 1,
    fontFamily: FONTS.opensan,
  },
});
