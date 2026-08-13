import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { VideoPlayerCardProps } from '@/types/video';
import { fmtTime } from '@/utils/format';
import { Ionicons } from '@expo/vector-icons';
import { Asset } from 'expo-asset';
import { useVideoPlayer, VideoView } from 'expo-video';
import * as VideoThumbnails from 'expo-video-thumbnails';
import { useIsFocused } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  GestureResponderEvent,
  Image,
  InteractionManager,
  LayoutChangeEvent,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const TRACK_H = 3.5;
const THUMB_SIZE = 13;
const POLL_MS = 250;


function InnerPlayer({ source }: { source: any }) {
  const isFocused = useIsFocused();
  const [isPlaying, setIsPlaying] = useState(true);
  const [status, setStatus] = useState<string>('loading');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [barWidth, setBarWidth] = useState(0);

  const progressAnim = useSharedValue(0);
  const bufferedAnim = useSharedValue(0);

  const videoViewRef = React.useRef<any>(null);

  const player = useVideoPlayer(source, (p) => {
    p.loop = false;
    p.play();
  });

  useEffect(() => {
    if (!isFocused && player.playing) {
      player.pause();
    }
  }, [isFocused, player]);

  useEffect(() => {
    const id = setInterval(() => {
      try {
        const ct = player.currentTime ?? 0;
        const dur = player.duration ?? 0;
        const buf = (player as any).bufferedPosition ?? 0;
        const playing = !!((player as any).playing);
        const currentStatus = (player as any).status ?? 'loading';

        setCurrentTime(ct);
        setIsPlaying(playing);
        setStatus(currentStatus);
        if (dur > 0 && dur !== duration) setDuration(dur);
        if (dur > 0) {
          progressAnim.value = withTiming(ct / dur, { duration: POLL_MS + 20, easing: Easing.linear });
          bufferedAnim.value = withTiming(Math.min(buf / dur, 1), { duration: POLL_MS + 80, easing: Easing.out(Easing.ease) });
        }
      } catch { }
    }, POLL_MS);
    return () => clearInterval(id);
  }, [player, duration]);

  const handlePlayPause = useCallback(() => {
    try {
      if (player.playing) {
        player.pause();
      } else {
        player.play();
      }
    } catch { }
  }, [player]);

  const handleSeek = useCallback((e: GestureResponderEvent) => {
    if (!barWidth || duration <= 0) return;
    const ratio = Math.max(0, Math.min(1, e.nativeEvent.locationX / barWidth));
    const seekTo = ratio * duration;
    try { player.seekBy(seekTo - currentTime); } catch { }
    setCurrentTime(seekTo);
    progressAnim.value = ratio;
  }, [player, barWidth, duration, currentTime]);

  const playedStyle = useAnimatedStyle(() => ({ width: `${progressAnim.value * 100}%` as any }));
  const bufferedStyle = useAnimatedStyle(() => ({ width: `${bufferedAnim.value * 100}%` as any }));
  const playedRatio = duration > 0 ? Math.min(currentTime / duration, 1) : 0;
  const thumbLeft = barWidth > 0
    ? Math.max(0, Math.min(barWidth - THUMB_SIZE, barWidth * playedRatio - THUMB_SIZE / 2))
    : 0;

  return (
    <>
      <VideoView
        ref={videoViewRef}
        player={player}
        style={StyleSheet.absoluteFillObject}
        contentFit={isFullscreen ? "cover" : "contain"}
        fullscreenOptions={{ enable: true }}
        allowsPictureInPicture
        nativeControls={false}
        onFullscreenEnter={() => setIsFullscreen(true)}
        onFullscreenExit={() => setIsFullscreen(false)}
      />

      <TouchableOpacity
        style={[StyleSheet.absoluteFillObject, styles.tapArea]}
        activeOpacity={1}
        onPress={handlePlayPause}
      >
        {status === 'loading' && (
          <View style={styles.centerCtrl}>
            <ActivityIndicator color={COLORS.milky} size="large" />
          </View>
        )}
        {status !== 'loading' && !isPlaying && (
          <View style={styles.centerCtrl}>
            <View style={styles.playRing}>
              <Ionicons
                name="play"
                size={26}
                color={COLORS.white}
                style={{ marginLeft: 3 }}
              />
            </View>
          </View>
        )}
      </TouchableOpacity>

      <View style={styles.ctrlBar} pointerEvents="box-none">
        <AppText style={styles.timeLabel}>{fmtTime(currentTime)}</AppText>

        <View style={styles.progressArea} pointerEvents="box-none">
          <TouchableOpacity
            style={styles.seekTarget}
            activeOpacity={1}
            onPress={handleSeek}
            onLayout={(e: LayoutChangeEvent) => setBarWidth(e.nativeEvent.layout.width)}
          >
            <View style={styles.track}>
              <Animated.View style={[StyleSheet.absoluteFill, styles.trackBuffered, bufferedStyle]} />
              <Animated.View style={[StyleSheet.absoluteFill, styles.trackPlayed, playedStyle]} />
            </View>
          </TouchableOpacity>
          {barWidth > 0 && <View style={[styles.thumbDot, { left: thumbLeft }]} />}
        </View>

        <AppText style={styles.timeLabel}>{fmtTime(duration)}</AppText>

        <TouchableOpacity style={styles.fullscreenBtn} onPress={() => videoViewRef.current?.enterFullscreen()}>
          <Ionicons name="expand" size={16} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </>
  );
}

export default function VideoPlayerCard({ item, isActive, onActivate }: VideoPlayerCardProps) {
  const [thumbnailUri, setThumbnailUri] = useState<string | null>(null);
  const [thumbLoading, setThumbLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const task = InteractionManager.runAfterInteractions(async () => {
      try {
        if (cancelled) return;
        setThumbLoading(true);

        let uri = item.source;
        
        // If it's a local require() number, use Asset
        if (typeof item.source === 'number') {
          const asset = await Asset.fromModule(item.source).downloadAsync();
          if (cancelled) return;
          uri = asset.localUri ?? asset.uri;
        }

        if (!uri) return;

        // Try 2000ms first to avoid black frames at the start of videos.
        for (const ms of [2000, 500, 0]) {
          try {
            const { uri: thumb } = await VideoThumbnails.getThumbnailAsync(uri, { time: ms, quality: 0.7 });
            if (!cancelled) setThumbnailUri(thumb);
            break;
          } catch (thumbErr) {
          }
        }
      } catch (e) {
      } finally {
        if (!cancelled) setThumbLoading(false);
      }
    });

    return () => {
      cancelled = true;
      task.cancel();
    };
  }, [item.source]);

  return (
    <View style={styles.card}>
      <View style={styles.videoContainer}>

        {thumbnailUri ? (
          <Image
            source={{ uri: thumbnailUri }}
            style={StyleSheet.absoluteFillObject}
            resizeMode="contain"
          />
        ) : (
          <View style={[StyleSheet.absoluteFillObject, styles.thumbFallback]}>
            {thumbLoading
              ? <ActivityIndicator color={COLORS.milky} size="large" />
              : <Ionicons name="film-outline" size={36} color={COLORS.grey} />
            }
          </View>
        )}

        <View style={styles.vignette} pointerEvents="none" />

        {isActive ? (
          <InnerPlayer source={item.source} />
        ) : (
          <TouchableOpacity
            style={[StyleSheet.absoluteFillObject, styles.tapArea]}
            activeOpacity={1}
            onPress={onActivate}
          >
            {!thumbLoading && (
              <View style={styles.centerCtrl}>
                <View style={styles.playRing}>
                  <Ionicons name="play" size={26} color={COLORS.white} style={{ marginLeft: 3 }} />
                </View>
              </View>
            )}
            <View style={styles.durationBadge} pointerEvents="none">
              <AppText style={styles.durationBadgeText}>{item.time}</AppText>
            </View>
          </TouchableOpacity>
        )}

      </View>

      <View style={styles.meta}>
        <AppText style={styles.titleText} numberOfLines={1}>{item.title}</AppText>
        <AppText style={styles.subText} numberOfLines={1}>{item.sub}</AppText>
        <View style={styles.statsRow}>
          <Ionicons name="play-circle-outline" size={13} color={COLORS.grey} />
          <AppText style={styles.statsText}>{item.views}</AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 280,
    marginRight: 16,
  },
  videoContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    overflow: 'hidden',
  },
  thumbFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
  },
  vignette: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.overlayLight,
  },
  tapArea: {
    paddingBottom: 42,
  },
  centerCtrl: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playRing: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.overlayMedium,
    borderWidth: 1.5,
    borderColor: COLORS.whiteBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctrlBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingBottom: 10,
    paddingTop: 8,
    gap: 6,
    backgroundColor: COLORS.overlayMedium,
  },
  timeLabel: {
    color: COLORS.white,
    fontSize: 10.5,
    minWidth: 30,
    textAlign: 'center',
  },
  fullscreenBtn: {
    paddingHorizontal: 4,
    paddingVertical: 2,
    marginLeft: 4,
  },
  progressArea: {
    flex: 1,
    height: 22,
    justifyContent: 'center',
    position: 'relative',
  },
  seekTarget: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
  },
  track: {
    height: TRACK_H,
    backgroundColor: COLORS.whiteOverlayLight,
    borderRadius: TRACK_H / 2,
    overflow: 'hidden',
  },
  trackBuffered: {
    backgroundColor: COLORS.whiteOverlayLight,
    borderRadius: 2,
  },
  trackPlayed: {
    backgroundColor: COLORS.whiteOverlayMedium,
    borderRadius: 2,
  },
  thumbDot: {
    position: 'absolute',
    top: '50%',
    marginTop: -(THUMB_SIZE / 2),
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: COLORS.white,
    elevation: 5,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.45,
    shadowRadius: 2.5,
  },
  durationBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: COLORS.overlayDark,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 5,
  },
  durationBadgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '600',
  },
  meta: {
    marginTop: 10,
  },
  titleText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.primary,
  },
  subText: {
    fontSize: 13,
    color: '#4B5563',
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    gap: 5,
  },
  statsText: {
    fontSize: 12,
    color: COLORS.grey,
  },
});
