import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { StudyReminderModalProps } from '@/types/screen';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

const StudyReminderModal: React.FC<StudyReminderModalProps> = ({
  visible,
  onClose,
  onResumeStudy,
  onSnooze,
  minutesAway = 15,
}) => {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalBox}>
              <Image
                source={require('@/assets/images/study_reminder.png')}
                style={styles.illustration}
                resizeMode="contain"
              />

              <View style={styles.badge}>
                <AppText style={styles.badgeText}>STUDY FOCUS REMINDER</AppText>
              </View>

              <AppText style={styles.title}>TIME TO HIT THE BOOKS!</AppText>

              <AppText style={styles.description}>
                You have been exploring other sections for{' '}
                <AppText style={styles.boldText}>{minutesAway} minute{minutesAway > 1 ? 's' : ''}</AppText>.
                Ready to continue your courses and keep your study momentum going?
              </AppText>

              <TouchableOpacity
                style={styles.primaryButton}
                activeOpacity={0.85}
                onPress={onResumeStudy}
              >
                <Ionicons name="book-outline" size={18} color={COLORS.white} style={{ marginRight: 8 }} />
                <AppText style={styles.primaryButtonText}>RESUME STUDYING</AppText>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                activeOpacity={0.8}
                onPress={onSnooze || onClose}
              >
                <AppText style={styles.secondaryButtonText}>STAY HERE</AppText>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default StudyReminderModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlayDark,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalBox: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    width: '100%',
    maxWidth: 330,
    shadowColor: COLORS.pureBlack,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  illustration: {
    width: 140,
    height: 140,
    marginBottom: 12,
  },
  badge: {
    backgroundColor: COLORS.milky,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.blueLighter,
  },
  badgeText: {
    color: COLORS.darkPurple,
    fontSize: 10.5,
    fontWeight: '800',
    fontFamily: FONTS.opensan,
    letterSpacing: 1,
  },
  title: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 18,
    fontFamily: FONTS.opensan,
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  description: {
    color: COLORS.greyDark,
    fontSize: 13,
    fontFamily: FONTS.opensan,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 24,
    paddingHorizontal: 6,
  },
  boldText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  primaryButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.darkPurple,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 10,
    shadowColor: COLORS.darkPurple,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: 13.5,
    fontFamily: FONTS.opensan,
    letterSpacing: 0.8,
  },
  secondaryButton: {
    backgroundColor: COLORS.greyBg,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  secondaryButtonText: {
    color: COLORS.greyDark,
    fontWeight: '700',
    fontSize: 12,
    fontFamily: FONTS.opensan,
    letterSpacing: 0.5,
  },
});
