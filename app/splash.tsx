import { SplashProps } from '@/.expo/types/screen';
import COLORS from '@/constants/colors';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet } from 'react-native';

export const Splash: React.FC<SplashProps> = ({ onFinish }) => {
  const router = useRouter();

  const scaleAnim = useRef(new Animated.Value(1.4)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const containerOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 1000,
      easing: Easing.out(Easing.elastic(1.2)),
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }).start(() => {
          Animated.timing(containerOpacity, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }).start(() => {
            if (onFinish) onFinish(); 
            // Navigation logic is handled in RootLayout,
            // but if you need to navigate early, you can use:
            // const onboarded = false;
    //  router.push(ROUTES.home)
          });
        });
      }, 300);
    });
  }, [scaleAnim, textOpacity, containerOpacity, onFinish]);

  return (
    <Animated.View style={[styles.container, { opacity: containerOpacity }]}>
      <Animated.Image
        source={require('../assets/images/icon.png')}
        style={[styles.logo, { transform: [{ scale: scaleAnim }] }]}
        resizeMode="contain"
      />
      <Animated.Text style={[styles.text, { opacity: textOpacity }]}>
        GRESSIO
      </Animated.Text>
    </Animated.View>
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
  logo: {
    width: 200,
    height: 200,
  },
  text: {
    marginTop: 20,
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 3,
  },
});
