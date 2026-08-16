import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import React from 'react';
import { StyleSheet, View, Alert, TouchableOpacity } from 'react-native';
import { TimetableCardProps } from '@/types/timetable';
import { getColorString } from '@/utils/color';
import { formatTime } from '@/utils/date';
import { useDeleteTimetableEvent } from '@/hooks/useSpace';

const TimetableCard: React.FC<TimetableCardProps> = ({ event }) => {
  const cardColor = getColorString(event.color);
  const { mutate: deleteEvent } = useDeleteTimetableEvent();

  const handleLongPress = () => {
    Alert.alert(
      'Delete Event',
      `Are you sure you want to delete "${event.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteEvent(event.id) }
      ]
    );
  };

  return (
    <TouchableOpacity 
      style={styles.container} 
      activeOpacity={0.8}
      onLongPress={handleLongPress}
    >
      {/* Left Time Column */}
      <View style={styles.timeColumn}>
        <AppText style={styles.timeText}>{formatTime(event.startTime)}</AppText>
        <AppText style={styles.timeToText}>To</AppText>
        <AppText style={styles.timeText}>{formatTime(event.endTime)}</AppText>
      </View>

      {/* Right Event Detail Card */}
      <View style={[styles.cardContainer, { backgroundColor: cardColor }]}>
        <View style={styles.cardHeader}>
          <AppText style={styles.titleText}>{event.title}</AppText>
          {event.tag && (
            <AppText style={styles.tagText}>{event.tag.toUpperCase()}</AppText>
          )}
        </View>

        {event.topic && (
          <View style={styles.row}>
            <AppText style={styles.label}>Topic:</AppText>
            <AppText style={styles.value} numberOfLines={1}>
              {event.topic}
            </AppText>
          </View>
        )}

        {event.venue && (
          <View style={styles.row}>
            <AppText style={styles.label}>Venue:</AppText>
            <AppText style={styles.value} numberOfLines={1}>
              {event.venue}
            </AppText>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 16,
    marginHorizontal: 4,
    marginTop: 4,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    alignItems: 'stretch',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  timeColumn: {
    width: 85,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  timeText: {
    fontSize: 14,
    color: COLORS.textDark,
    fontFamily: FONTS.opensan,
  },
  timeToText: {
    fontSize: 16,
    color: COLORS.textDark,
    fontFamily: FONTS.opensan,
    marginVertical: 8,
  },
  cardContainer: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  titleText: {
    fontSize: 16,
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
  },
  tagText: {
    fontSize: 14,
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  label: {
    fontSize: 14,
    color: COLORS.white,
    fontFamily: FONTS.opensan,
  },
  value: {
    flex: 1,
    fontSize: 14,
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    marginLeft: 16,
    textAlign: 'right',
  },
});

export default TimetableCard;
