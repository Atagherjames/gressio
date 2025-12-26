// app/splash.tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { SplashProps } from '../.expo/types/screen';

export const Splash: React.FC<SplashProps> = ({ onFinish }) => {
  const logo1Opacity = useRef(new Animated.Value(1)).current;
  const logo2Opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timeout = setTimeout(() => {
      Animated.parallel([
        Animated.timing(logo1Opacity, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(logo2Opacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setTimeout(() => {
          onFinish?.();
        }, 700);
      });
    }, 800);

    return () => clearTimeout(timeout);
  }, [logo1Opacity, logo2Opacity, onFinish]);

  return (
    <ScreenWrapper
      bg={COLORS.white}
      statusBarBg={COLORS.white}
      statusBarStyle="dark"
    >
      <View style={styles.container}>
        {/* first logo: 75 x 81 */}
        <Animated.Image
          source={require('../assets/images/icon1.png')}
          style={[styles.logo1, { opacity: logo1Opacity }]}
          resizeMode="contain"
        />
        {/* second logo with text: 227 x 118 */}
        <Animated.Image
          source={require('../assets/images/icon2.png')}
          style={[styles.logo2, { opacity: logo2Opacity }]}
          resizeMode="contain"
        />
      </View>
    </ScreenWrapper>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo1: {
    width: 75,
    height: 81,
  },
  logo2: {
    position: 'absolute',
    width: 227,
    height: 118,
  },
});
