import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useCreateTimetableEvent } from '@/hooks/useSpace';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import CustomInput from '@/components/ui/CustomInput';
import { formatTime } from '@/utils/date';
import {
  Modal,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CreateTimetableModalProps } from '@/types/timetable';

const colorOptions = [
  { name: 'Purple', value: 'purple', color: COLORS.bluePurple },
  { name: 'Pink', value: 'pink', color: COLORS.pinkRed },
  { name: 'Blue', value: 'blue', color: COLORS.blue },
  { name: 'Dark', value: 'dark', color: COLORS.textDark },
];

const CreateTimetableModal: React.FC<CreateTimetableModalProps> = ({
  visible,
  onClose,
  selectedDate,
}) => {
  const { mutate: createEvent, isPending } = useCreateTimetableEvent();
  const insets = useSafeAreaInsets();

  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [venue, setVenue] = useState('');
  const [tag, setTag] = useState('');
  const [color, setColor] = useState('purple');
  
  const [startTime, setStartTime] = useState(new Date(selectedDate.setHours(9, 0, 0, 0)));
  const [endTime, setEndTime] = useState(new Date(selectedDate.setHours(12, 0, 0, 0)));
  
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const handleSave = () => {
    if (!title.trim()) return;

    createEvent({
      title,
      topic,
      venue,
      tag,
      color,
      date: selectedDate.toISOString(),
      startTime: startTime.toISOString(),
      endTime: endTime.toISOString(),
    }, {
      onSuccess: () => {
        onClose();
        // Reset form
        setTitle('');
        setTopic('');
        setVenue('');
        setTag('');
      }
    });
  };



  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>
          <View style={styles.header}>
            <AppText style={styles.headerTitle}>Add Class</AppText>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={COLORS.textDark} />
            </TouchableOpacity>
          </View>

          <KeyboardAwareScrollView 
            style={styles.form} 
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            bottomOffset={60}
          >
            <AppText style={styles.label}>Class Title (e.g. ENG 325)*</AppText>
            <CustomInput
              placeholder="Enter title"
              value={title}
              onChangeText={setTitle}
              maxLength={15}
            />

            <AppText style={styles.label}>Tag (e.g. ART)</AppText>
            <CustomInput
              placeholder="Enter tag"
              value={tag}
              onChangeText={setTag}
              maxLength={8}
            />

            <AppText style={styles.label}>Topic</AppText>
            <CustomInput
              placeholder="Enter topic"
              value={topic}
              onChangeText={setTopic}
              maxLength={35}
            />

            <AppText style={styles.label}>Venue</AppText>
            <CustomInput
              placeholder="Enter venue"
              value={venue}
              onChangeText={setVenue}
              maxLength={25}
            />

            <View style={styles.timeRow}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <AppText style={styles.label}>Start Time</AppText>
                <TouchableOpacity style={styles.timeBtn} onPress={() => setShowStartPicker(true)}>
                  <AppText style={styles.timeBtnText}>{formatTime(startTime)}</AppText>
                </TouchableOpacity>
              </View>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <AppText style={styles.label}>End Time</AppText>
                <TouchableOpacity style={styles.timeBtn} onPress={() => setShowEndPicker(true)}>
                  <AppText style={styles.timeBtnText}>{formatTime(endTime)}</AppText>
                </TouchableOpacity>
              </View>
            </View>

            {showStartPicker && (
              <DateTimePicker
                value={startTime}
                mode="time"
                display="default"
                onChange={(event, date) => {
                  setShowStartPicker(false);
                  if (date) setStartTime(date);
                }}
              />
            )}
            
            {showEndPicker && (
              <DateTimePicker
                value={endTime}
                mode="time"
                display="default"
                onChange={(event, date) => {
                  setShowEndPicker(false);
                  if (date) setEndTime(date);
                }}
              />
            )}

            <AppText style={styles.label}>Card Color</AppText>
            <View style={styles.colorRow}>
              {colorOptions.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  style={[
                    styles.colorCircle,
                    { backgroundColor: opt.color },
                    color === opt.value && styles.colorSelected
                  ]}
                  onPress={() => setColor(opt.value)}
                />
              ))}
            </View>

            <TouchableOpacity 
              style={[styles.saveBtn, (!title || isPending) && { opacity: 0.5 }]} 
              onPress={handleSave}
              disabled={!title || isPending}
            >
              <AppText style={styles.saveBtnText}>
                {isPending ? 'Saving...' : 'Save Class'}
              </AppText>
            </TouchableOpacity>
            
            <View style={{ height: 40 }} />
          </KeyboardAwareScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.greyBorder,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  closeBtn: {
    padding: 4,
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    color: COLORS.textDarkAlt,
    fontFamily: FONTS.opensan,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: COLORS.milky,
    borderRadius: 8,
    padding: 14,
    fontSize: 15,
    fontFamily: FONTS.opensan,
    color: COLORS.textDark,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeBtn: {
    backgroundColor: COLORS.milky,
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  timeBtnText: {
    fontSize: 15,
    fontFamily: FONTS.opensan,
    color: COLORS.textDark,
  },
  colorRow: {
    flexDirection: 'row',
    gap: 16,
  },
  colorCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  colorSelected: {
    borderWidth: 3,
    borderColor: COLORS.black,
  },
  saveBtn: {
    backgroundColor: COLORS.bluePurple,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 30,
  },
  saveBtnText: {
    color: COLORS.white,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
    fontSize: 16,
  },
});

export default CreateTimetableModal;
