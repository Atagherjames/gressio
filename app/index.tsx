import COLORS from '@/constants/colors';
import { ROUTES } from '@/constants/routes';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import AppText from '@/components/ui/AppText';

import { ButtonConfig } from '@/types/screen';
import LoginRequiredModal from '@/components/LoginRequiredModal';
import ScreenWrapper from '@/components/ScreenWrapper';
import { Href } from 'expo-router';
// SVG imports
import { FONTS } from '@/constants/font';
import Book from '../assets/images/icons/book.svg';
import Gist from '../assets/images/icons/gist.svg';
import People from '../assets/images/icons/people.svg';
import Play from '../assets/images/icons/play.svg';
import Space from '../assets/images/icons/space.svg';
import Speaker from '../assets/images/icons/speaker.svg';


const TASKS = [
  { text: 'Visit a friend', time: '3:00 PM' },
  { text: 'Visit a friend', time: '3:00 PM' },
  { text: 'Visit a friend', time: '3:00 PM' },
  { text: 'Visit a friend', time: '3:00 PM' },
];

const RESTRICTED = ['LEARN DECK', 'MY SPACE', 'COMMUNITY'];

const BUTTONS: ButtonConfig[] = [
  { label: 'LEARN DECK', icon: <Book height={28} width={28} color="#fff" /> },
  { label: 'CAMPUS GIST', icon: <Gist height={28} width={28} color="#fff" /> },
  { label: 'MY SPACE', icon: <Space height={28} width={28} color="#fff" /> },
  { label: 'CLIP', icon: <Play height={28} width={28} color="#fff" /> },
  { label: 'COMMUNITY', icon: <People height={28} width={28} color="#fff" /> },
  {
    label: 'MARKET PLACE',
    icon: <Speaker height={28} width={28} color="#fff" />,
    screen: '/(advert)/main',
  },
];


export default function Index() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const handleRestrictedPress = () => setModalVisible(true);
  return (
    <ScreenWrapper bg={COLORS.milky} statusBarBg={COLORS.primary}>
      <View style={styles.headerBar}>
        <TouchableOpacity
          style={styles.row}
          onPress={() => router.push(ROUTES.login)}
          activeOpacity={0.8}
        >
          <MaterialIcons name="account-circle" size={28} color={COLORS.primary} />
          <AppText style={styles.headerTitle}>HI! Login</AppText>
        </TouchableOpacity>
        <Feather name="settings" size={24} color={COLORS.primary} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.taskBarWrapper}>
          <View style={styles.taskBarSection}>
            <AppText style={styles.taskBarTitle}>Task Reminder</AppText>
            {TASKS.map((task, idx) => (
              <View key={idx} style={styles.taskRow}>
                <View style={styles.iconContainer}>
                  <MaterialIcons name="radio-button-unchecked" size={18} color={COLORS.black} />
                </View>
                <View style={styles.taskLabelContainer}>
                  <AppText style={styles.taskText}>{task.text}</AppText>
                </View>
                <View style={styles.timeContainer}>
                  <AppText style={styles.taskTime}>{task.time}</AppText>
                </View>
              </View>
            ))}
          </View>
          <View style={styles.timeSection}>
            <View style={styles.timeBox}>
              <View style={styles.timeBoxTitle}>
                <AppText style={styles.timeTitleText}>Time</AppText>
              </View>
              <View style={styles.timeBoxCount}>
                <AppText style={styles.timeCountText}>2:37</AppText>
              </View>
            </View>
            <View style={styles.quoteBox}>
              <View style={styles.quoteBoxTitle}>
                <AppText style={styles.quoteTitle}>Quote</AppText>
              </View>
              <View style={styles.quoteBoxContent}>
                <AppText style={styles.quoteText}>
                  "Success is not final, failure is not fatal: it is the courage to continue that counts."
                </AppText>
                <AppText style={styles.quoteAuthor}>- Winston S. Churchill</AppText>
              </View>
            </View>
          </View>
        </View>

        {/* Main buttons */}
        <View style={styles.buttonGrid}>
          {BUTTONS.map((btn, idx) => {
            const isRestricted = RESTRICTED.includes(btn.label);
            return (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.gridBtn,
                  { backgroundColor: isRestricted ? '#312E3F' : COLORS.primary },
                ]}
                onPress={
                  isRestricted
                    ? handleRestrictedPress
                    : () => {
                        if (btn.screen) {
                          router.push(btn.screen as Href);
                        }
                      }
                }
                activeOpacity={0.85}
              >
                {btn.icon}
                <AppText style={styles.mainBtnText}>{btn.label}</AppText>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <LoginRequiredModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onLoginPress={() => {
          setModalVisible(false);
          router.push(ROUTES.login);
        }}
      />

      <TouchableOpacity
        style={styles.bottomBtn}
        onPress={() => router.push(ROUTES.login)}
      >
        <AppText style={styles.bottomBtnText}>LOGIN / SIGN UP</AppText>
      </TouchableOpacity>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  headerBar: {
    backgroundColor: COLORS.milky,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    paddingHorizontal: 14,
    paddingBottom: 10,
  },
  row: { flexDirection: 'row', alignItems: 'center' },

  headerTitle: {
    marginLeft: 10,
    fontSize: 16,
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
    fontWeight: 'bold',
  },

  taskBarWrapper: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    marginBottom: 18,
    paddingVertical: 12,
    elevation: 3,
    shadowColor: COLORS.primary,
  },
  taskBarSection: {
    flex: 2,
    padding: 8,
    paddingTop:0,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    justifyContent: 'center',
  },

  taskBarTitle: {
    fontFamily: FONTS.opensan,
    fontWeight: 'bold',
    color: COLORS.white,
    fontSize: 16,
    backgroundColor: COLORS.blue,
    textAlign: 'center',
    paddingVertical: 7,
  
    borderRadius: 8,
    letterSpacing: 1.5,
    marginBottom: 12,
    marginLeft:-10,
  alignSelf: 'center',
marginTop:-40,
  width: '95%',   
  maxWidth: 250,     
  },

  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    height: 38,
  },
  iconContainer: {
    backgroundColor: '#938DA4',
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    width: 32,
    height: '100%',
  },
  taskLabelContainer: {
    backgroundColor: '#938DA4',
    borderRadius: 0,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    height: '100%',
  },
  timeContainer: {
    backgroundColor: '#938DA4',
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
    width: 'auto',
    height: '100%',
  },

  taskText: {
    marginLeft: 6,
    color: COLORS.black,
    flex: 1,
    fontSize: 13,
    fontFamily: FONTS.opensan,
  },

  taskTime: {
    color: COLORS.black,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
    fontSize: 13,
  },

  timeSection: {
    flex: 1,
    alignItems: 'center',
    paddingLeft: 7,
  },
  timeBox: {
    width: 105,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    overflow: 'hidden',
    marginBottom: 10,
    alignSelf: 'center',
  },
  timeBoxTitle: {
    backgroundColor: COLORS.milky,
    paddingVertical: 6,
    alignItems: 'center',
  },

  timeTitleText: {
    color: COLORS.blue,
    fontFamily: FONTS.opensan,
    fontWeight: 'bold',
    fontSize: 13,
    letterSpacing: 1,
  },

  timeBoxCount: {
    backgroundColor: COLORS.blue,
    paddingVertical: 10,
    alignItems: 'center',
  },

  timeCountText: {
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontWeight: 'bold',
    fontSize: 24,
    letterSpacing: 2,
  },

  quoteBox: {
    width: 105,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    overflow: 'hidden',
    alignSelf: 'center',
    elevation: 2,
    shadowColor: COLORS.primary,
    marginBottom: 10,
  },
  quoteBoxTitle: {
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    paddingVertical: 6,
  },

  quoteTitle: {
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
    letterSpacing: 1,
  },

  quoteBoxContent: {
    backgroundColor: COLORS.milky,
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 6,
  },

  quoteText: {
    color: COLORS.primary,
    fontSize: 11,
    fontFamily: FONTS.italic,
    textAlign: 'center',
    marginVertical: 4,
  },

  quoteAuthor: {
    color: COLORS.primary,
    fontSize: 9,
    marginTop: 1,
    fontFamily: FONTS.opensan,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 10,
    paddingHorizontal: 14,
    marginBottom: -100,
  },

  gridBtn: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    marginHorizontal: 10,
    elevation: 2,
    shadowColor: COLORS.primary,
    width: '38%',
    aspectRatio: 1,
  },

  mainBtnText: {
    marginTop: 10,
    color: '#fff',
    fontFamily: FONTS.opensan,
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
    letterSpacing: 1,
  },

  bottomBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    width: '80%',
    elevation: 3,
    paddingVertical: 16,
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 24,
    marginBottom: 24,
  },

  bottomBtnText: {
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontWeight: 'bold',
    fontSize: 17,
    letterSpacing: 2,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

