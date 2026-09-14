import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Defs, Rect } from 'react-native-svg';

import CalendarIcon from '@/components/icons/Calendar';
import AppText from '@/components/ui/AppText';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useDailyTasks } from '@/hooks/useSpace';

export default function ScheduleCard() {
  const normalizedDateStr = React.useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}T00:00:00.000Z`;
  }, []);
  const { data: tasksData, isLoading } = useDailyTasks(normalizedDateStr);
  const tasksArray = Array.isArray(tasksData) ? tasksData : (tasksData?.data || []);
  const now = new Date();

  const upcomingTasks = tasksArray.filter((task: any) => new Date(task.endTime) > now);

  const sortedTasks = [...upcomingTasks].sort((a, b) =>
    new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
  );

  const uniqueTasks = sortedTasks.filter((task: any, index: number, self: any[]) =>
    index === self.findIndex((t: any) => (
      t.title === task.title && t.startTime === task.startTime
    ))
  );

  const displayTasks = uniqueTasks.slice(0, 2);
  const hasTasks = displayTasks.length > 0;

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
        <AppText style={styles.title}>
          {hasTasks ? "Today's Schedule" : 'Set your Daily Reminder/Schedule'}
        </AppText>

        <View style={styles.middleContent}>
          {hasTasks ? (
            <View style={{ width: '100%', alignItems: 'flex-start', paddingHorizontal: 24 }}>
              {displayTasks.map((task: any, index: number) => (
                <AppText key={task.id || index} style={styles.taskText} numberOfLines={1}>
                  {index + 1}. {task.title}  {new Date(task.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </AppText>
              ))}
            </View>
          ) : (
            <>
              <View style={styles.iconWrapper}>
                <View style={styles.iconCircle}>
                  <CalendarIcon />
                </View>
              </View>
              <AppText style={styles.subtitle}>You have no scheduled today</AppText>
            </>
          )}
        </View>

        <TouchableOpacity activeOpacity={0.8} onPress={() => router.navigate('/(tabs)/space/add-event')}>
          <AppText style={styles.actionText}>
            {hasTasks ? 'VIEW TIMELINE' : '+ CREATE SCHEDULE'}
          </AppText>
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
  middleContent: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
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
    marginBottom: 8,
  },
  taskText: {
    color: COLORS.white,
    fontSize: 14,
    fontFamily: FONTS.opensan,
    marginBottom: 8,
  },
  actionText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
