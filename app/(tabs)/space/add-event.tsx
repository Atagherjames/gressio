import ProsettingIcon from '@/assets/images/icons/prosetting.svg';
import ScreenWrapper from '@/components/ScreenWrapper';
import DateSelector from '@/components/timetable/DateSelector';
import HourlyTimeline from '@/components/timetable/HourlyTimeline';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { getMonthStr } from '@/utils/date';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState, useEffect } from 'react';
import { StyleSheet, TouchableOpacity, View, InteractionManager, ActivityIndicator } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

const Index = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
      setIsReady(true);
    });
  }, []);

  return (
    <ScreenWrapper bg={COLORS.backgroundLight}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textDark} />
        </TouchableOpacity>
        <AppText style={styles.headerTitle}>Add new event</AppText>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.navigate('/profile')}>
          <ProsettingIcon width={28} height={28} color={COLORS.textDark} />
        </TouchableOpacity>
      </View>

      <KeyboardAwareScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 100 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Month Title */}
        <View style={styles.monthContainer}>
          <AppText style={styles.monthTitle}>{getMonthStr(selectedDate)}</AppText>
        </View>

        {/* Date Selector */}
        <DateSelector
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          variant="transparent"
          activeColor={COLORS.dateActiveCircle}
          textColor={COLORS.dateDayText}
        />

        {/* Timeline */}
        {isReady ? (
          <HourlyTimeline date={selectedDate} />
        ) : (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 }}>
            <ActivityIndicator size="large" color={COLORS.blue} />
          </View>
        )}
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  iconBtn: {
    padding: 4,
  },
  monthContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  monthTitle: {
    fontSize: 28,
    fontFamily: FONTS.opensan,
    fontWeight: '800',
    color: COLORS.textDark,
  },
});

export default Index;
