import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import React from 'react';
import { Modal, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function TermsModal({ visible, onClose }: {
  visible: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          activeOpacity={1}
          onPress={onClose}
        />
        <View style={styles.modalContent}>
          <AppText style={styles.modalTitle}>GRESSIO TERMS OF USE</AppText>

          <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
            <AppText style={styles.modalSectionTitle}>Acceptance</AppText>
            <AppText style={styles.modalText}>
              By using <AppText style={styles.modalBrand}>Gressio</AppText>, you agree to
              these terms and our privacy policy.
            </AppText>

            <AppText style={styles.modalSectionTitle}>Eligibility</AppText>
            <AppText style={styles.modalText}>
              You must be a verified student or authorized user to use{' '}
              <AppText style={styles.modalBrand}>Gressio</AppText>. Some features may require
              identity confirmation (e.g., student ID, edu email).
            </AppText>

            <AppText style={styles.modalSectionTitle}>User Responsibilities</AppText>
            <AppText style={styles.modalText}>
              You agree to.{'\n'}
              • Use <AppText style={styles.modalBrand}>Gressio</AppText> for lawful purposes.
              {'\n'}
              • Not upload harmful, abusive, or misleading content.{'\n'}
              • Respect intellectual property and copyright rules.{'\n'}
              • Keep your login details private.
            </AppText>

            <AppText style={styles.modalSectionTitle}>Content Ownership</AppText>
            <AppText style={styles.modalText}>
              You retain ownership of your uploaded content. By uploading, you grant{' '}
              <AppText style={styles.modalBrand}>Gressio</AppText> a limited license to
              display and distribute it within the app.{' '}
              <AppText style={styles.modalBrand}>Gressio</AppText> reserves the right to
              remove content violating policies.
            </AppText>

            <AppText style={styles.modalSectionTitle}>AI Study Helper Disclaimer</AppText>
            <AppText style={styles.modalText}>
              The AI feature is for educational support only and does not replace
              lecturers or official academic sources.
            </AppText>

            <AppText style={styles.modalSectionTitle}>Limitation of Liability</AppText>
            <AppText style={styles.modalText}>
              <AppText style={styles.modalBrand}>Gressio</AppText> is provided "as is." We do
              not guarantee uninterrupted service or absolute accuracy of content. We
              are not responsible for loss, damage, or academic errors caused by user
              misuse or third‑party actions.
            </AppText>

            <AppText style={styles.modalSectionTitle}>Termination</AppText>
            <AppText style={styles.modalText}>
              We may suspend or terminate accounts that violate terms or abuse platform
              features.
            </AppText>

            <AppText style={styles.modalSectionTitle}>Governing Law</AppText>
            <AppText style={styles.modalText}>
              These terms are governed by the laws of the Federal Republic of Nigeria
              (and applicable international data laws for global users).
            </AppText>
          </ScrollView>

          <TouchableOpacity
            style={styles.modalPrimaryBtn}
            onPress={onClose}
            activeOpacity={0.85}
          >
            <AppText style={styles.modalPrimaryText}>Accept All</AppText>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.milky,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 40,
    maxHeight: '85%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: 1,
  },
  modalBody: {
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 18,
    marginBottom: 6,
  },
  modalText: {
    fontSize: 14,
    color: COLORS.black,
    lineHeight: 22,
  },
  modalBrand: {
    fontWeight: '700',
    color: COLORS.blue,
  },
  modalPrimaryBtn: {
    backgroundColor: COLORS.blue,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
  },
  modalPrimaryText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
