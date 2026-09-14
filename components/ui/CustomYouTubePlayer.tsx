import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { CustomYouTubePlayerProps } from '@/types/video';
import { getYoutubeThumbnail } from '@/utils/youtube';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, Image, Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function CustomYouTubePlayer({
  videoId,
  isActive,
  thumbnailUrl,
  height,
  width,
  mode = 'course',
  onVideoEnd,
}: CustomYouTubePlayerProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [playerError, setPlayerError] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setIsPaused(false);
      setPlayerError(null);
    }
  }, [isActive]);

  const playerWidth = width || SCREEN_WIDTH;
  const playerHeight = height || (mode === 'clip' ? SCREEN_HEIGHT : 220);

  if (mode === 'clip' && !isActive) {
    const thumbUri =
      thumbnailUrl ||
      getYoutubeThumbnail(videoId, 'max') ||
      `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

    return (
      <View style={StyleSheet.absoluteFillObject}>
        <Image source={{ uri: thumbUri }} style={StyleSheet.absoluteFillObject} resizeMode="cover" />
        <View style={[StyleSheet.absoluteFillObject, styles.center]} pointerEvents="none">
          <Ionicons name="play" size={56} color="rgba(255, 255, 255, 0.8)" />
        </View>
      </View>
    );
  }

  const isClip = mode === 'clip';

  const customCSS = `
    (function() {
      var css = document.createElement('style');
      css.type = 'text/css';
      css.innerHTML = 'html, body { width: 100% !important; height: 100% !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: #000 !important; } .container { position: absolute !important; top: 0 !important; left: 0 !important; width: 100% !important; height: 100% !important; padding-bottom: 0 !important; } .video, iframe { width: 100% !important; height: 100% !important; }';
      document.head.appendChild(css);
    })();
    true;
  `;

  return (
    <View style={isClip ? [StyleSheet.absoluteFillObject, { backgroundColor: COLORS.pureBlack }] : [{ width: '100%', height: playerHeight }]}>
      <YoutubePlayer
        height={playerHeight}
        width={isClip ? playerWidth : undefined}
        play={isActive && !isPaused}
        videoId={videoId}
        viewContainerStyle={isClip ? { width: playerWidth, height: playerHeight } : undefined}
        webViewStyle={{ opacity: 0.99 }}
        webViewProps={
          isClip
            ? {
              scrollEnabled: false,
              bounces: false,
              injectedJavaScript: customCSS,
            }
            : undefined
        }
        onReady={() => setIsReady(true)}
        onChangeState={(state: string) => {
          if (state === 'ended' && onVideoEnd) {
            onVideoEnd();
          }
        }}
        onError={(err: string) => {
          if (isClip) setPlayerError(String(err));
        }}
        initialPlayerParams={{
          controls: true,
          modestbranding: true,
          rel: false,
          loop: isClip,
          playlist: isClip ? videoId : undefined,
          preventFullScreen: isClip,
        }}
        playList={isClip ? [videoId] : undefined}
      />

      {isClip && (
        <>
          {/* Top Mask to hide YouTube title/owner */}
          <View style={styles.topMask} pointerEvents="none" />

          {/* Bottom Mask to hide YouTube share/watch on youtube buttons */}
          <View style={styles.bottomMask} pointerEvents="none" />
        </>
      )}

      {isClip && playerError && (
        <View style={[styles.embedErrorOverlay, styles.center]}>
          <Ionicons name="alert-circle-outline" size={44} color={COLORS.orange} />
          <AppText style={styles.embedErrorText}>Playback restricted by video owner</AppText>
          <TouchableOpacity
            style={styles.openYtBtn}
            onPress={() => Linking.openURL(`https://www.youtube.com/watch?v=${videoId}`)}
          >
            <AppText style={styles.openYtBtnText}>Watch on YouTube ↗</AppText>
          </TouchableOpacity>
        </View>
      )}

      {/* Loading Spinner overlay */}
      {!isReady && isActive && (
        <View style={[StyleSheet.absoluteFillObject, styles.center, { backgroundColor: COLORS.pureBlack }]} pointerEvents="none">
          <ActivityIndicator size="large" color={COLORS.white} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  topMask: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120, // Covers the top title bar
    backgroundColor: COLORS.pureBlack,
    zIndex: 10,
  },
  bottomMask: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120, // Covers the bottom controls and share buttons
    backgroundColor: COLORS.pureBlack,
    zIndex: 10,
  },
  embedErrorOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.85)',
    paddingHorizontal: 24,
    gap: 12,
  },
  embedErrorText: {
    color: COLORS.white,
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    textAlign: 'center',
  },
  openYtBtn: {
    backgroundColor: COLORS.orange,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 8,
  },
  openYtBtnText: {
    color: COLORS.white,
    fontFamily: 'Inter-Bold',
    fontSize: 13,
  },
});
