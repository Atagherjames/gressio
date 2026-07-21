import { LoginRequiredModalProps } from '@/types/screen';
import COLORS from '@/constants/colors';
import React from 'react';
import {
    Modal,
    StyleSheet,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import AppText from '@/components/ui/AppText';

const LoginRequiredModal: React.FC<LoginRequiredModalProps> = ({
  visible,
  onClose,
  onLoginPress,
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
          <TouchableWithoutFeedback onPress={() => { /* Prevent closing on modal tap */ }}>
            <View style={styles.modalBox}>
              <AppText style={styles.instruction}>TO PERFORM THIS OPERATION</AppText>
              <TouchableOpacity style={styles.button} onPress={onLoginPress}>
                <AppText style={styles.buttonText}>LOGIN / SIGN UP</AppText>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default LoginRequiredModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(16,16,16,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#BFC3FF',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
    minWidth: 250,
  },
  instruction: {
    color: COLORS.primary,
    fontWeight: 'bold',
    letterSpacing: 1,
    textAlign: 'center',
    marginBottom: 16,
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 7,
    paddingVertical: 12,
    paddingHorizontal: 36,
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 1,
    fontSize: 15,
  },
});
