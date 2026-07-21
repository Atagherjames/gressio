import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import ReactNativeModal from 'react-native-modal';

interface PaymentSuccessModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function PaymentSuccessModal({ visible, onClose }: PaymentSuccessModalProps) {
  return (
    <ReactNativeModal
      isVisible={visible}
      onBackButtonPress={onClose}
      onBackdropPress={onClose}
      backdropOpacity={0.5}
      style={styles.modal}
      animationIn="fadeIn"
      animationOut="fadeOut"
      useNativeDriver
      useNativeDriverForBackdrop
    >
      <View style={styles.container}>
        <View style={styles.iconWrapper}>
          <Ionicons name="checkmark-done" size={60} color={COLORS.red} />
        </View>
        <AppText style={styles.title}>PAYMENT SUCCESSFULL</AppText>
        <TouchableOpacity style={styles.cancelBtn} activeOpacity={0.8} onPress={onClose}>
          <AppText style={styles.cancelBtnText}>CANCEL</AppText>
        </TouchableOpacity>
      </View>
    </ReactNativeModal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    width: '100%',
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  iconWrapper: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primary,
    fontFamily: FONTS.opensan,
    marginBottom: 32,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  cancelBtn: {
    backgroundColor: COLORS.blueLightest,
    width: 200,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '800',
    fontFamily: FONTS.opensan,
  },
});
