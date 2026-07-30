import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import CalendarIcon from '@/components/icons/Calendar';
import { FONTS } from '@/constants/font';
import Svg, { Defs, Rect } from 'react-native-svg';
import SharedGradient from '@/components/ui/SharedGradient';

export default function ScheduleCard() {
  return (
    <View style={styles.container}>
      <View style={styles.background}>
        <Svg width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <SharedGradient id="scheduleCardGrad" />
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#scheduleCardGrad)" />
        </Svg>
      </View>
      
      <View style={styles.content}>
        <AppText style={styles.title}>Set your Daily Reminder/Schedule</AppText>
        
        <View style={styles.iconWrapper}>
          <View style={styles.iconCircle}>
            <CalendarIcon />
          </View>
        </View>
        
        <AppText style={styles.subtitle}>You have no scheduled today</AppText>
        
        <TouchableOpacity activeOpacity={0.8}>
          <AppText style={styles.actionText}>+ CREATE SCHEDULE</AppText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
    width: '100%',
    position: 'relative',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
    width: '100%',
  },
  title: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
    marginBottom: 20,
  },
  iconWrapper: {
    marginBottom: 16,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  subtitle: {
    color: COLORS.white,
    fontSize: 12,
    fontStyle: 'italic',
    marginBottom: 24,
  },
  actionText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
