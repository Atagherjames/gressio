import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { useAuth } from '@/hooks/ctx';
import { saveSecureItem } from '@/hooks/function';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import { OnboardingPageProps as OnboardingPage } from "../.expo/types/screen";
const { width, height } = Dimensions.get('window');


const onboardingPages: OnboardingPage[] = [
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

const AUTO_SWITCH_INTERVAL = 3500; 

const Onboarding: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState<number>(0);
  const router = useRouter();
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const { setHasOnboarded } = useAuth()

 useEffect(() => {
  if (page < onboardingPages.length - 1) {
    intervalRef.current = setTimeout(() => {
      setPage(prev => prev + 1);
    }, AUTO_SWITCH_INTERVAL);
  } else {
    intervalRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        await saveSecureItem('onboardingStatus', { hasOnboarded: true });
        setHasOnboarded?.(true);
        router.replace('/');
      } finally {
        setLoading(false);
      }
    }, AUTO_SWITCH_INTERVAL);
  }

  return () => {
    if (intervalRef.current) {
      clearTimeout(intervalRef.current);
    }
  };
}, [page, router]);


const handleGetStarted = async () => {
  setLoading(true);
  try {
    await saveSecureItem('onboardingStatus', { hasOnboarded: true });
    setHasOnboarded?.(true);
    router.replace('/');
  } finally {
    setLoading(false);
  }
};

const current = onboardingPages[page];

  return (
    <ScreenWrapper bg={current.bgColor} style={{ flex: 1 }}>
         <Spinner visible={loading}   color={COLORS.primary} />
      <View style={styles.flex}>
        <Image
          source={current.image}
          style={styles.image}
          resizeMode="cover"
        />
        <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
          <Text style={styles.buttonText}>GET STARTED</Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    position: 'relative',
    width: '100%',
  },
  image: {
    width: width,
    height: height * 0.7,
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  button: {
    backgroundColor: '#111827',
    borderRadius: 8,
    paddingVertical: 18,
    width: '90%',
    alignSelf: 'center',
    position: 'absolute',
    bottom: 60, 
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 17,
    textAlign: 'center',
  },
});
