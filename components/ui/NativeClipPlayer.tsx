import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useEffect } from 'react';
import { ActivityIndicator, AppState, Dimensions, Pressable, StyleSheet, View } from 'react-native';

export default function NativeClipPlayer({
  mediaUrl,
  isActive,
  onDoubleTap,
}: {
  mediaUrl: string;
  isActive: boolean;
  onDoubleTap?: () => void;
}) {
  const player = useVideoPlayer(mediaUrl, (p) => {
    p.loop = true;
  });

  const { status } = useEvent(player, 'statusChange', { status: player.status });
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'active') {
        if (isActive) {
          player.play();
        }
      } else {
        player.pause();
      }
    });
    return () => subscription.remove();
  }, [isActive, player]);

  useEffect(() => {
    if (isActive && AppState.currentState === 'active') {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive, player]);

  const togglePlayPause = () => {
    if (player.playing) {
      player.pause();
    } else {
      player.play();
    }
  };

  const lastTapRef = React.useRef<number>(0);

  const handlePress = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      // Double tap
      if (onDoubleTap) onDoubleTap();
      lastTapRef.current = 0; // reset
    } else {
      lastTapRef.current = now;
      setTimeout(() => {
        if (lastTapRef.current === now) {
          togglePlayPause();
        }
      }, 300);
    }
  };

  const handleLongPress = (e: any) => {
    const { locationX } = e.nativeEvent;
    const { width } = Dimensions.get('window');
    
    // If long press is on the right side of the screen (e.g. right 40%)
    if (locationX > width * 0.6) {
      try { player.playbackRate = 2.0; } catch {}
    }
  };

  const handlePressOut = () => {
    try { player.playbackRate = 1.0; } catch {}
  };

  return (
    <>
      <VideoView
        player={player}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        nativeControls={false}
      />
      <Pressable 
        style={StyleSheet.absoluteFill} 
        onPress={handlePress}
        onLongPress={handleLongPress}
        onPressOut={handlePressOut}
        delayLongPress={400}
      />

      {status === 'loading' && (
        <View style={[StyleSheet.absoluteFill, styles.center]} pointerEvents="none">
          <ActivityIndicator size="large" color={COLORS.white} />
        </View>
      )}

      {!isPlaying && status !== 'loading' && (
        <View style={[StyleSheet.absoluteFill, styles.center]} pointerEvents="none">
          <Ionicons name="play" size={72} color="rgba(255, 255, 255, 0.7)" />
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
