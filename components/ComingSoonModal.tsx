import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { ComingSoonModalProps } from '@/types/screen';
import React from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

const ComingSoonModal: React.FC<ComingSoonModalProps> = ({
  visible,
  onClose,
  title,
  description,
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
                source={require('@/assets/images/coming_soon.png')}
                style={styles.illustration}
                resizeMode="contain"
              />

              <AppText style={styles.featureTitle}>
                {title ? title.toUpperCase() : 'FEATURE'}
              </AppText>

              <View style={styles.badge}>
                <AppText style={styles.badgeText}>COMING SOON</AppText>
              </View>

              <AppText style={styles.description}>
                {description ||
                  'We are actively working to bring this feature to Gressio. Stay tuned for upcoming updates!'}
              </AppText>

              <TouchableOpacity
                style={styles.button}
                activeOpacity={0.8}
                onPress={onClose}
              >
                <AppText style={styles.buttonText}>GOT IT</AppText>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ComingSoonModal;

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
    borderRadius: 20,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
    shadowColor: COLORS.pureBlack,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  illustration: {
    width: 140,
    height: 140,
    marginBottom: 12,
  },
  featureTitle: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 18,
    fontFamily: FONTS.opensan,
    textAlign: 'center',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  badge: {
    backgroundColor: COLORS.milky,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.blueLighter,
  },
  badgeText: {
    color: COLORS.darkPurple,
    fontSize: 11,
    fontWeight: '700',
    fontFamily: FONTS.opensan,
    letterSpacing: 1,
  },
  description: {
    color: COLORS.greyDark,
    fontSize: 13,
    fontFamily: FONTS.opensan,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 22,
    paddingHorizontal: 8,
  },
  button: {
    backgroundColor: COLORS.darkPurple,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 40,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
    fontFamily: FONTS.opensan,
    letterSpacing: 0.8,
  },
});
