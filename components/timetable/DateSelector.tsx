import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { DateItem, DateSelectorProps } from '@/types/timetable';
import { generateDates } from '@/utils/date';

const DateSelector: React.FC<DateSelectorProps> = ({
  selectedDate,
  onSelectDate,
  variant = 'default',
  activeColor = COLORS.blue,
  textColor = COLORS.textDarkAlt,
}) => {
  const [dates, setDates] = useState<DateItem[]>([]);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    setDates(generateDates(selectedDate, 30));
  }, [selectedDate]);

  const isSameDay = (d1: Date, d2: Date) => {
    return (
      d1.getDate() === d2.getDate() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getFullYear() === d2.getFullYear()
    );
  };

  return (
    <View style={[
      styles.container,
      variant === 'transparent' ? styles.containerTransparent : { backgroundColor: COLORS.blueLighter }
    ]}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {dates.map((item, index) => {
          const isSelected = isSameDay(item.date, selectedDate);

          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.dateBlock,
                variant === 'transparent' ? styles.dateBlockTransparent : (isSelected && styles.dateBlockSelected),
              ]}
              onPress={() => onSelectDate(item.date)}
              activeOpacity={0.7}
            >
              <AppText
                style={[
                  styles.dayText,
                  { color: textColor },
                  variant === 'transparent' && styles.dayTextTransparent,
                  isSelected && variant !== 'transparent' && styles.dayTextSelected
                ]}
              >
                {item.dayStr}
              </AppText>

              <View style={[
                variant === 'transparent' ? styles.numCircleTransparent : {},
                isSelected && variant === 'transparent' ? { backgroundColor: activeColor, borderRadius: 18, overflow: 'hidden' } : {}
              ]}>
                <AppText
                  style={[
                    styles.numText,
                    variant === 'transparent' && styles.numTextTransparent,
                    isSelected && styles.numTextSelected
                  ]}
                >
                  {item.dateNum}
                </AppText>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
  },
  containerTransparent: {
    backgroundColor: 'transparent',
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 16,
  },
  dateBlock: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  dateBlockTransparent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  numCircleTransparent: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  dateBlockSelected: {
    backgroundColor: COLORS.blue,
  },
  dayText: {
    fontSize: 14,
    color: COLORS.textDarkAlt,
    fontWeight: '600',
    fontFamily: FONTS.opensan,
    marginBottom: 4,
  },
  dayTextTransparent: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 0,
  },
  dayTextSelected: {
    color: COLORS.white,
  },
  numText: {
    fontSize: 14,
    color: COLORS.textDarkAlt,
    fontFamily: FONTS.opensan,
  },
  numTextTransparent: {
    fontWeight: 'bold',
  },
  numTextSelected: {
    color: COLORS.white,
  },
});

export default DateSelector;
