import ScreenWrapper from '@/components/ScreenWrapper';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { ROUTES } from '../constants/routes';

const { width, height } = Dimensions.get('window');

const onboardingPages = [
  {
    bgColor: '#EEF0FF',
    image: require('../assets/images/onboard1.png'),
  },
  {
    bgColor: '#723C9E',
    image: require('../assets/images/onboard2.png'),
  },
  {
    bgColor: '#FE8125',
    image: require('../assets/images/onboard3.png'),
  },
];

export default function Onboarding() {
  const [page, setPage] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (page < onboardingPages.length - 1) {
      setPage(page + 1);
    } else {
      router.replace(ROUTES.login);
    }
  };

  const current = onboardingPages[page];

  const buttonLabel = page === onboardingPages.length - 1 ? "GET STARTED" : "NEXT";

  return (
    <ScreenWrapper style={[styles.page, { backgroundColor: current.bgColor }]}>
      <Image source={current.image} style={styles.image} resizeMode="contain" />
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>{buttonLabel}</Text>
      </TouchableOpacity>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  image: {
    width: width * 0.95,
    height: height * 0.7,
    alignSelf: 'center',
  },
  button: {
    backgroundColor: '#111827',
    borderRadius: 10,
    paddingVertical: 18,
    width: '90%',
    alignSelf: 'center',
    position: 'absolute',
    bottom: 100,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 17,
    textAlign: 'center',
  },
});
