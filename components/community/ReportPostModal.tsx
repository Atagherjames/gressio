import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

const REPORT_REASONS = [
  'Spam or misleading',
  'Inappropriate or sexually explicit',
  'Harassment or hate speech',
  'Violence or dangerous content',
  'Misinformation',
  'Copyright or intellectual property violation',
  'Other',
];

interface ReportPostModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (reason: string, details?: string) => Promise<void>;
}

export default function ReportPostModal({
  visible,
  onClose,
  onSubmit,
}: ReportPostModalProps) {
  const [selectedReason, setSelectedReason] = useState<string>(REPORT_REASONS[0]);
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!selectedReason) return;
    setSubmitting(true);
    try {
      await onSubmit(selectedReason, details.trim() || undefined);
      setDetails('');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalBox}>
              <AppText style={styles.modalTitle}>Report Content</AppText>
              <AppText style={styles.modalSubtitle}>
                Help us keep the Gressio community safe. Why are you reporting this post?
              </AppText>

              <View style={styles.reasonsList}>
                {REPORT_REASONS.map((reason) => {
                  const isSelected = selectedReason === reason;
                  return (
                    <TouchableOpacity
                      key={reason}
                      style={[styles.reasonItem, isSelected && styles.reasonItemSelected]}
                      onPress={() => setSelectedReason(reason)}
                      activeOpacity={0.7}
                    >
                      <View style={[styles.radioCircle, isSelected && styles.radioCircleSelected]}>
                        {isSelected && <View style={styles.radioInner} />}
                      </View>
                      <AppText style={[styles.reasonText, isSelected && styles.reasonTextSelected]}>
                        {reason}
                      </AppText>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {selectedReason === 'Other' && (
                <TextInput
                  style={styles.detailsInput}
                  value={details}
                  onChangeText={setDetails}
                  placeholder="Please provide details (optional)"
                  placeholderTextColor={COLORS.greyDark}
                  multiline
                />
              )}

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.btn, styles.cancelBtn]}
                  onPress={onClose}
                  disabled={submitting}
                >
                  <AppText style={styles.cancelText}>Cancel</AppText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.btn, styles.submitBtn]}
                  onPress={handleSubmit}
                  disabled={submitting || !selectedReason}
                >
                  {submitting ? (
                    <ActivityIndicator size="small" color={COLORS.white} />
                  ) : (
                    <AppText style={styles.submitText}>Submit Report</AppText>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalBox: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 12,
    color: COLORS.textMediumDark,
    fontFamily: FONTS.opensan,
    marginBottom: 16,
  },
  reasonsList: {
    marginBottom: 16,
  },
  reasonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 4,
  },
  reasonItemSelected: {
    backgroundColor: '#F1F5F9',
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: COLORS.greyDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioCircleSelected: {
    borderColor: COLORS.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  reasonText: {
    fontSize: 13,
    color: COLORS.pureBlack,
    fontFamily: FONTS.opensan,
  },
  reasonTextSelected: {
    fontWeight: '600',
    color: COLORS.primary,
  },
  detailsInput: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    padding: 10,
    minHeight: 60,
    fontSize: 12,
    color: COLORS.pureBlack,
    backgroundColor: '#F8FAFC',
    marginBottom: 16,
    fontFamily: FONTS.opensan,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtn: {
    backgroundColor: '#F1F5F9',
  },
  cancelText: {
    color: COLORS.greyDark,
    fontWeight: '600',
    fontSize: 13,
  },
  submitBtn: {
    backgroundColor: COLORS.red,
  },
  submitText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 13,
  },
});
