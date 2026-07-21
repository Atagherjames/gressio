// app/calls/incoming.tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  LayoutChangeEvent,
  StyleSheet,
  View,
} from 'react-native';
import AppText from '@/components/ui/AppText';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const INCOMING_BG = require('@/assets/images/incoming.png');
const AVATAR = require('@/assets/images/videocallself.png');

const SLIDER_HEIGHT = 52;
const SLIDER_PADDING = 4;
const KNOB_SIZE = 44;

const IncomingCallScreen = () => {
  const router = useRouter();

  const [maxTranslate, setMaxTranslate] = useState(0);
  const translateX = useSharedValue(0);
  const onLeft = useSharedValue(true); 

  const handleAnswered = () => {
    router.replace('/space/videocall');
  };

  const onSliderLayout = (e: LayoutChangeEvent) => {
    const width = e.nativeEvent.layout.width;
    const max = width - SLIDER_PADDING * 2 - KNOB_SIZE;
    setMaxTranslate(max);
  };

  const panGesture = Gesture.Pan()
    .runOnJS(true)
    .onUpdate(e => {
      if (onLeft.value) {
        translateX.value = Math.max(0, Math.min(e.translationX, maxTranslate));
      } else {
        translateX.value = Math.max(
          0,
          Math.min(maxTranslate, maxTranslate + e.translationX),
        );
      }
    })
    .onEnd(() => {
      const threshold = maxTranslate * 0.5; 

      if (translateX.value > threshold) {
        const target = Math.max(
          threshold + 10,
          Math.min(maxTranslate, threshold + 20),
        );

        translateX.value = withTiming(target, { duration: 120 }, finished => {
          if (finished) {
            runOnJS(handleAnswered)();
          }
        });
        onLeft.value = false;
      } else {
        translateX.value = withTiming(0, { duration: 160 });
        onLeft.value = true;
      }
    });

  const knobStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <ScreenWrapper bg={COLORS.primary}>
      <ImageBackground source={INCOMING_BG} style={styles.bg} blurRadius={12}>
        <View style={styles.centerContainer}>
          <Image source={AVATAR} style={styles.avatar} />
          <AppText style={styles.name}>Borsha Akther</AppText>
          <AppText style={styles.subtitle}>Incoming call</AppText>
        </View>

        <View style={styles.bottomContainer}>
          <View style={styles.rowBetween}>
            <View style={styles.actionItem}>
              <View style={styles.actionCircle}>
                <Ionicons name="time-outline" size={20} color="white" />
              </View>
              <AppText style={styles.actionText}>Remind me</AppText>
            </View>

            <View style={styles.actionItem}>
              <View style={styles.actionCircle}>
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={20}
                  color="white"
                />
              </View>
              <AppText style={styles.actionText}>Message</AppText>
            </View>
          </View>

          {/* Slide to answer */}
          <View style={styles.sliderContainer} onLayout={onSliderLayout}>
            <View style={styles.sliderTrack}>
              <AppText style={styles.sliderLabel}>slide to answer</AppText>

              <GestureDetector gesture={panGesture}>
                <Animated.View style={[styles.sliderKnob, knobStyle]}>
                  <Ionicons name="call" size={22} color="rgba(28, 181, 54, 1)" />
                </Animated.View>
              </GestureDetector>
            </View>
          </View>
        </View>
      </ImageBackground>
    </ScreenWrapper>
  );
};

export default IncomingCallScreen;

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    justifyContent: 'space-between',
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
  },
  name: {
    fontFamily: FONTS.opensan,
    fontSize: 22,
    fontWeight: '700',
    color: 'white',
  },
  subtitle: {
    marginTop: 4,
    fontFamily: FONTS.opensan,
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  bottomContainer: {
    paddingHorizontal: 32,
    paddingBottom: 32,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  actionItem: {
    alignItems: 'center',
  },
  actionCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  actionText: {
    fontFamily: FONTS.opensan,
    fontSize: 12,
    color: 'white',
  },
  sliderContainer: {
    borderRadius: SLIDER_HEIGHT / 2,
    overflow: 'hidden',
  },
  sliderTrack: {
    height: SLIDER_HEIGHT,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: SLIDER_HEIGHT / 2,
    justifyContent: 'center',
  },
  sliderLabel: {
    position: 'absolute',
    alignSelf: 'center',
    fontFamily: FONTS.opensan,
    color: 'rgba(255, 255, 255, 1)',
    fontSize: 14,
  },
  sliderKnob: {
    position: 'absolute',
    left: SLIDER_PADDING,
    width: KNOB_SIZE,
    height: KNOB_SIZE,
    borderRadius: KNOB_SIZE / 2,
    backgroundColor: 'rgba(255, 255, 255, 1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
