import { SplashProps } from '@/.expo/types/screen';
import COLORS from '@/constants/colors';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

export const Splash: React.FC<SplashProps> = ({ onFinish }) => {
  const router = useRouter();

  // Animation refs
  const logoScale = useRef(new Animated.Value(2.2)).current;
  const logoTranslateY = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const containerOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Stage 1 shrink
    Animated.timing(logoScale, {
      toValue: 1.1,
      duration: 950,
      easing: Easing.out(Easing.elastic(1.1)),
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        // Stage 2 shrink
        Animated.timing(logoScale, {
          toValue: 0.7,
          duration: 500,
          easing: Easing.out(Easing.elastic(1.1)),
          useNativeDriver: true,
        }).start(() => {
          // Logo slide up & text reveal together
          Animated.parallel([
            Animated.timing(logoTranslateY, {
              toValue: -34,
              duration: 340,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }),
            Animated.timing(textOpacity, {
              toValue: 1,
              duration: 80,
              useNativeDriver: true,
            }),
          ]).start(() => {
            setTimeout(() => {
              Animated.timing(containerOpacity, {
                toValue: 0,
                duration: 480,
                useNativeDriver: true,
              }).start(() => {
                if (onFinish){
                 onFinish();
                }
              });
            }, 600);
          });
        });
      }, 390);
    });
  }, [logoScale, logoTranslateY, textOpacity, containerOpacity, onFinish]);

  return (
    <Animated.View style={[styles.container, { opacity: containerOpacity }]}>
      <View style={styles.centeredStack}>
        <Animated.Image
          source={require('../assets/images/icon.png')}
          style={[
            styles.logo,
            {
              transform: [
                { scale: logoScale },
                { translateY: logoTranslateY },
              ],
            },
          ]}
          resizeMode="contain"
        />
        <Animated.Text
          style={[
            styles.text,
            { opacity: textOpacity },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit={true}
        >
          GRESSIO
        </Animated.Text>
      </View>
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
  centeredStack: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  logo: {
    width: 160,
    height: 160,
    zIndex: 2,
  },
  text: {
    marginTop: -30,    
    fontSize: 30,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 2,
    textAlign: 'center',
    zIndex: 1,
    includeFontPadding: false,
  },
});
