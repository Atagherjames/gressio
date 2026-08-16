import ProsettingIcon from '@/assets/images/icons/prosetting.svg';
import ScreenWrapper from '@/components/ScreenWrapper';
import CreateTimetableModal from '@/components/timetable/CreateTimetableModal';
import DateSelector from '@/components/timetable/DateSelector';
import TimetableCard from '@/components/timetable/TimetableCard';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useTimetableEvents } from '@/hooks/useSpace';
import { TimetableEvent } from '@/types/timetable';
import { isToday } from '@/utils/date';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

const TimetableScreen = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [modalVisible, setModalVisible] = useState(false);

  const { data: events, isLoading } = useTimetableEvents(selectedDate.toISOString());

  const formatHeaderDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textDark} />
        </TouchableOpacity>
        <AppText style={styles.headerTitle}>My Timetable</AppText>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/space/settings')}>
          <ProsettingIcon width={28} height={28} color={COLORS.textDark} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Date Info */}
        <View style={styles.dateInfoContainer}>
          <View>
            <AppText style={styles.todayText}>
              {isToday(selectedDate) ? 'Today' : 'Selected Date'}
            </AppText>
            <AppText style={styles.fullDateText}>{formatHeaderDate(selectedDate)}</AppText>
          </View>
          <TouchableOpacity>
            <Ionicons name="calendar-outline" size={28} color={COLORS.textDark} />
          </TouchableOpacity>
        </View>

        {/* Date Selector */}
        <DateSelector selectedDate={selectedDate} onSelectDate={setSelectedDate} />

        {/* Classes Label */}
        <View style={styles.classLabelContainer}>
          <View style={styles.classLabelBadge}>
            <AppText style={styles.classLabelText}>
              {isToday(selectedDate) ? "Today's Class" : "Classes"}
            </AppText>
          </View>
        </View>

        {/* Events List */}
        <View style={styles.listContainer}>
          <Spinner visible={isLoading} color={COLORS.blue} />
          {!isLoading && events && events.length > 0 ? (
            events.map((event: TimetableEvent) => (
              <TimetableCard key={event.id} event={event} />
            ))
          ) : !isLoading ? (
            <AppText style={styles.emptyText}>No classes scheduled for this day.</AppText>
          ) : null}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={32} color={COLORS.white} />
      </TouchableOpacity>

      <CreateTimetableModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        selectedDate={selectedDate}
      />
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
  dateInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  todayText: {
    fontSize: 16,
    color: COLORS.textDark,
    fontFamily: FONTS.opensan,
    marginBottom: 4,
  },
  fullDateText: {
    fontSize: 20,
    color: COLORS.textDark,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
  },
  classLabelContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  classLabelBadge: {
    backgroundColor: COLORS.white,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  classLabelText: {
    fontSize: 14,
    color: COLORS.textDark,
    fontFamily: FONTS.opensan,
    fontWeight: '600',
  },
  listContainer: {
    paddingHorizontal: 16,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
  },
  fab: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.black,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});

export default TimetableScreen;
