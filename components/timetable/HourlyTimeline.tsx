import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useCreateDailyTask, useDailyTasks, useDeleteDailyTask, useUpdateDailyTask } from '@/hooks/useSpace';
import { generateAllHours, parseHourToDate } from '@/utils/date';
import * as Burnt from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Keyboard, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

interface HourlyTimelineProps {
  date: Date;
}

const hours = generateAllHours();

const HourlyTimeline: React.FC<HourlyTimelineProps> = ({ date }) => {
  const [inputs, setInputs] = useState<{ [key: string]: string }>({});
  const [originalInputs, setOriginalInputs] = useState<{ [key: string]: string }>({});
  const [taskIds, setTaskIds] = useState<{ [key: string]: string }>({});

  const { mutate: createTask, isPending: isCreating } = useCreateDailyTask();
  const { mutate: updateTask, isPending: isUpdating } = useUpdateDailyTask();
  const { mutate: deleteTask, isPending: isDeleting } = useDeleteDailyTask();

  const normalizedDateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}T00:00:00.000Z`;
  const { data: tasksData, isLoading: isLoadingTasks } = useDailyTasks(normalizedDateStr);

  useEffect(() => {
    if (tasksData) {
      const tasksArray = Array.isArray(tasksData) ? tasksData : (tasksData?.data || []);
      const newInputs: { [key: string]: string } = {};
      const newTaskIds: { [key: string]: string } = {};

      tasksArray.forEach((evt: any) => {
        const d = new Date(evt.startTime);
        let h = d.getHours();
        const period = h >= 12 ? 'pm' : 'am';
        h = h % 12;
        if (h === 0) h = 12;
        const key = `${h} ${period}`;

        newInputs[key] = evt.title;
        newTaskIds[key] = evt.id;
      });
      setInputs(newInputs);
      setOriginalInputs(newInputs);
      setTaskIds(newTaskIds);
    } else {
      setInputs({});
      setOriginalInputs({});
      setTaskIds({});
    }
  }, [tasksData, date]);

  const handleChange = (hour: string, text: string) => {
    setInputs(prev => ({ ...prev, [hour]: text }));
  };

  const handleBlur = (hour: string) => {
    const text = inputs[hour]?.trim() || '';
    const originalText = originalInputs[hour]?.trim() || '';
    const existingId = taskIds[hour];

    // OPTIMIZATION: Do not hit the backend if the value hasn't changed
    if (text === originalText) {
      return;
    }

    // Optimistically update original value so rapid double-blurs are ignored
    setOriginalInputs(prev => ({ ...prev, [hour]: text }));

    // Auto-Delete if cleared
    if (!text) {
      if (existingId) {
        deleteTask(existingId);
        setTaskIds(prev => {
          const next = { ...prev };
          delete next[hour];
          return next;
        });
      }
      return;
    }

    const startTime = parseHourToDate(date, hour);

    // Prevent setting events for past dates and times (only for new tasks)
    if (!existingId && startTime < new Date()) {
      Burnt.toast({ title: 'Invalid Time', message: 'You cannot create tasks in the past.', preset: 'error', duration: 3 });
      setInputs(prev => ({ ...prev, [hour]: '' }));
      return;
    }

    const endTime = new Date(startTime);
    endTime.setHours(startTime.getHours() + 1);

    if (existingId) {
      updateTask({ id: existingId, payload: { title: text } });
    } else {
      createTask({
        title: text,
        date: normalizedDateStr,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        color: COLORS.dateActiveCircle,
      });
    }
  };

  const visibleHours = hours.filter(hour => {
    const isPast = parseHourToDate(date, hour) < new Date();
    const hasTask = !!taskIds[hour];
    return !isPast || hasTask;
  });

  if (visibleHours.length === 0) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center', paddingVertical: 40 }]}>
        <AppText style={{ fontSize: 16, color: COLORS.grey, fontFamily: FONTS.opensan }}>
          No tasks were set on this day.
        </AppText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Spinner visible={isCreating || isUpdating || isDeleting} color={COLORS.blue} />
      {/* Left Timeline Column */}
      <View style={styles.timelineColumn}>
        <View style={styles.verticalLine} />
        {visibleHours.map((hour, index) => (
          <View key={hour} style={[styles.timeNode, { marginTop: index === 0 ? 0 : 35 }]}>
            <View style={[styles.timeBubble, index === 0 ? styles.timeBubbleActive : {}]}>
              <AppText style={styles.timeText}>{hour}</AppText>
            </View>
          </View>
        ))}
      </View>

      {/* Right Content Column */}
      <View style={styles.contentColumn}>
        <View style={styles.contentCard}>
          {visibleHours.map((hour, index) => {
            const isPast = !taskIds[hour] && parseHourToDate(date, hour) < new Date();
            const isExistingTaskInPast = !!taskIds[hour] && parseHourToDate(date, hour) < new Date();

            return (
              <View key={hour} style={[styles.inputRow, index === visibleHours.length - 1 ? styles.lastInputRow : {}]}>
                <TextInput
                  style={[styles.input, inputs[hour] ? styles.inputActive : {}]}
                  placeholder={isPast ? "Cannot schedule in the past" : "Write down here"}
                  placeholderTextColor={COLORS.textMuted}
                  value={inputs[hour] || ''}
                  onChangeText={(text) => handleChange(hour, text)}
                  onBlur={() => handleBlur(hour)}
                  onEndEditing={() => handleBlur(hour)}
                  onSubmitEditing={() => handleBlur(hour)}
                  editable={!(isPast || isExistingTaskInPast)}
                  returnKeyType="send"
                />
                {inputs[hour] && inputs[hour].length > 0 && !(isPast || isExistingTaskInPast) && (
                  <TouchableOpacity
                    onPress={() => { handleBlur(hour); Keyboard.dismiss(); }}
                    style={styles.sendBtn}
                  >
                    <Ionicons name="send" size={16} color={COLORS.timelineHighlight} />
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
    flex: 1,
  },
  timelineColumn: {
    width: 60,
    alignItems: 'center',
    position: 'relative',
    paddingVertical: 16,
  },
  verticalLine: {
    position: 'absolute',
    top: 34,
    bottom: 34,
    width: 2,
    backgroundColor: COLORS.yellow,
    zIndex: 0,
  },
  timeNode: {
    zIndex: 1,
    height: 36,
    justifyContent: 'center',
  },
  timeBubble: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.milky,
  },
  timeBubbleActive: {
    backgroundColor: COLORS.timelineHighlight,
  },
  timeText: {
    fontSize: 10,
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
    textAlign: 'center',
  },
  contentColumn: {
    flex: 1,
    paddingLeft: 10,
  },
  contentCard: {
    backgroundColor: COLORS.blueLighter,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    minHeight: 500,
  },
  inputRow: {
    height: 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
    marginBottom: 35,
  },
  lastInputRow: {
    borderBottomWidth: 0,
    marginBottom: 0,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: FONTS.opensan,
    color: COLORS.greyDark,
    padding: 0,
    margin: 0,
  },
  inputActive: {
    color: COLORS.timelineHighlight,
    fontWeight: '700',
  },
  sendBtn: {
    padding: 8,
    marginLeft: 8,
  },
});

export default HourlyTimeline;
