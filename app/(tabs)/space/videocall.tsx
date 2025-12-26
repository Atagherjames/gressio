// app/calls/video.tsx
import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    ImageBackground,
    PanResponder,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';

const REMOTE_BG = require('@/assets/images/videocallbg.png');
const SELF_THUMB = require('@/assets/images/videocallself.png');

const CONTROL_SIZE = 50;
const BACK_ICON_COLOR = 'rgba(0, 14, 8, 1)';

const SLIDER_HEIGHT = 180;
const INNER_HEIGHT = 144; 
const THUMB_SIZE = 12;
const TRACK_CENTER_X = 18;

const Index = () => {
  const router = useRouter();

  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [volume, setVolume] = useState(0.6); // 0 - 1

  const handleGoBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  // vertical drag inside inner track
  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gesture) => {
      const raw = INNER_HEIGHT - gesture.dy;
      const clamped = Math.max(0, Math.min(INNER_HEIGHT, raw));
      setVolume(clamped / INNER_HEIGHT);
    },
  });

  const filledHeight = INNER_HEIGHT * volume;
  const thumbTop =
    (SLIDER_HEIGHT - INNER_HEIGHT) / 2 + // top offset for inner track
    (INNER_HEIGHT - filledHeight) -
    THUMB_SIZE / 2;

  return (
    <ScreenWrapper bg={COLORS.primary}>
      <ImageBackground source={REMOTE_BG} style={styles.bg}>
        {/* Back icon top left */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={handleGoBack}>
            <Ionicons name="arrow-back" size={22} color={BACK_ICON_COLOR} />
          </TouchableOpacity>
        </View>

        {/* Self view top right */}
        <View style={styles.selfViewWrapper}>
          <Image source={SELF_THUMB} style={styles.selfView} />
        </View>

        {/* Volume slider left */}
        <View style={styles.sliderWrapper}>
          <View style={styles.sliderTrack} {...panResponder.panHandlers}>
            <View style={styles.sliderInnerTrack}>
              <View
                style={[
                  styles.sliderFilled,
                  { height: filledHeight },
                ]}
              />
            </View>

            {/* thumb perfectly centered on inner track */}
            <View
              style={[
                styles.sliderThumb,
                { top: thumbTop },
              ]}
            />

            {/* volume icon inside container */}
            <View style={styles.sliderIconWrapper}>
              <Ionicons
                name={
                  isSpeakerOn ? 'volume-high-outline' : 'volume-mute-outline'
                }
                size={18}
                color="white"
              />
            </View>
          </View>
        </View>

        {/* Bottom controls */}
        <View style={styles.controlsRow}>
          {/* Mic */}
          <TouchableOpacity
            style={styles.controlCircle}
            onPress={() => setIsMicMuted(v => !v)}
          >
            <Ionicons
              name={isMicMuted ? 'mic-off-outline' : 'mic-outline'}
              size={20}
              color={isMicMuted ? '#F04438' : 'white'}
            />
          </TouchableOpacity>

          {/* Speaker */}
          <TouchableOpacity
            style={styles.controlCircle}
            onPress={() => setIsSpeakerOn(v => !v)}
          >
            <Ionicons
              name={
                isSpeakerOn ? 'volume-high-outline' : 'volume-mute-outline'
              }
              size={20}
              color={isSpeakerOn ? 'white' : '#F04438'}
            />
          </TouchableOpacity>

          {/* Video */}
          <TouchableOpacity
            style={styles.controlCircle}
            onPress={() => setIsVideoOn(v => !v)}
          >
            <Ionicons
              name={isVideoOn ? 'videocam-outline' : 'videocam-off-outline'}
              size={20}
              color={isVideoOn ? 'white' : '#F04438'}
            />
          </TouchableOpacity>

          {/* Chat */}
          <TouchableOpacity
            style={[styles.controlCircle, styles.chatCircle]}
            onPress={() => setIsChatOpen(v => !v)}
          >
            <Ionicons
              name={
                isChatOpen
                  ? 'chatbubble-ellipses'
                  : 'chatbubble-ellipses-outline'
              }
              size={20}
              color="white"
            />
          </TouchableOpacity>

          {/* End call */}
          <TouchableOpacity
            style={[styles.controlCircle, styles.endCircle]}
            onPress={handleGoBack}
          >
            <Ionicons name="close" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </ScreenWrapper>
  );
};

export default Index;

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  selfViewWrapper: {
    position: 'absolute',
    top: 60,
    right: 16,
    width: 96,
    height: 120,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  selfView: {
    width: '100%',
    height: '100%',
  },
  sliderWrapper: {
    position: 'absolute',
    left: 16,
    top: '35%',
  },
  sliderTrack: {
    width: 36,
    height: SLIDER_HEIGHT,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingVertical: 8,
    alignItems: 'center',
  },
  sliderInnerTrack: {
    width: 8,
    height: INNER_HEIGHT,
    borderRadius: 4,
    backgroundColor: 'rgba(210, 214, 225, 1)',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  sliderFilled: {
    width: '100%',
    backgroundColor: 'rgba(32, 160, 144, 1)',
  },
  sliderThumb: {
    position: 'absolute',
    left: TRACK_CENTER_X - THUMB_SIZE / 2,
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: 'white',
  },
  sliderIconWrapper: {
    position: 'absolute',
    bottom: 8,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  controlCircle: {
    width: CONTROL_SIZE,
    height: CONTROL_SIZE,
    borderRadius: CONTROL_SIZE / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatCircle: {
    backgroundColor: 'rgba(32, 160, 144, 1)',
  },
  endCircle: {
    backgroundColor: '#F04438',
  },
});
