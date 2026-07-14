import COLORS from '@/constants/colors';
import AppText from '@/components/ui/AppText';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';

interface InternetModalProps {
  isVisible: boolean;
  handleRetry: () => void;
  title?: string;
  description?: string;
  shortDescription?: string;
  btnTxt?: string;
  btnDisable?: boolean;
}

export default function InternetModal({
  isVisible,
  handleRetry,
  title = 'No Internet Connection',
  description = "It looks like you're not connected to the internet.",
  shortDescription = 'Please check your connection and try again.',
  btnTxt = 'Try Again',
  btnDisable = false,
}: InternetModalProps) {
  return (
    <Modal
      isVisible={isVisible}
      animationIn="fadeIn"
      animationInTiming={1000}
      animationOut="fadeOut"
      animationOutTiming={600}
      avoidKeyboard
      backdropOpacity={0.7}
      style={styles.modalStyle}
      statusBarTranslucent
    >
      <View style={styles.wrapper}>
        <View style={styles.topWrap}>
          <AppText style={styles.titleText}>{title}</AppText>
          <Image
            source={require('../../assets/images/signal.png')}
            resizeMode="contain"
            style={[{ tintColor: COLORS.primary }, styles.signalStyle]}
          />
        </View>
        <View style={styles.bottomWrap}>
          <AppText style={styles.descTxt}>{description}</AppText>
          <AppText style={styles.shortDescTxt}>{shortDescription}</AppText>
          <TouchableOpacity
            activeOpacity={0.6}
            disabled={btnDisable}
            style={styles.button}
            onPress={handleRetry}
          >
            <AppText style={styles.buttonText}>{btnTxt}</AppText>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalStyle: {
    justifyContent: 'center',
    margin: 20,
  },
  wrapper: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    overflow: 'hidden',
  },
  topWrap: {
    justifyContent: 'center',
    paddingVertical: 20,
    alignItems: 'center',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
  },
  titleText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: 10,
  },
  signalStyle: {
    height: 80,
    width: 80,
    alignSelf: 'center',
    marginTop: 10,
  },
  bottomWrap: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    alignItems: 'center',
  },
  descTxt: {
    color: COLORS.black,
    textAlign: 'center',
    fontSize: 16,
  },
  shortDescTxt: {
    marginTop: 5,
    color: COLORS.black,
    textAlign: 'center',
    fontSize: 14,
    opacity: 0.7,
  },
  button: {
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingVertical: 14,
    backgroundColor: COLORS.secondary,
    marginTop: 20,
    marginBottom: 5,
  },
  buttonText: {
    fontSize: 15,
    color: COLORS.white,
    fontWeight: 'bold',
  },
});
