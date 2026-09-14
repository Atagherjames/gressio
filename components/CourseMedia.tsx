import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { CourseMediaProps } from '@/types/video';
import { getYoutubeId, getYoutubeThumbnail } from '@/utils/youtube';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import { Asset } from 'expo-asset';
import { useVideoPlayer, VideoView } from 'expo-video';
import * as VideoThumbnails from 'expo-video-thumbnails';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  InteractionManager,
  StyleSheet,
  View
} from 'react-native';
import CustomYouTubePlayer from '@/components/ui/CustomYouTubePlayer';

async function resolveVideoUri(videoUrl: string | number): Promise<string> {
  if (typeof videoUrl === 'string') return videoUrl;
  const asset = await Asset.fromModule(videoUrl).downloadAsync();
  const uri = asset.localUri ?? asset.uri;
  if (!uri) throw new Error('Could not resolve asset URI');
  return uri;
}

function CourseMediaThumb({
  videoUrl,
  thumbnailUri: propThumb,
  onRatioKnown,
}: Pick<CourseMediaProps, 'videoUrl' | 'thumbnailUri'> & { onRatioKnown?: (ratio: number) => void }) {
  const [localThumb, setLocalThumb] = useState<string | null>(propThumb ?? null);
  const [thumbLoading, setThumbLoading] = useState(!propThumb && !!videoUrl);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  useEffect(() => {
    if (propThumb || !videoUrl) return;

    // Direct YouTube thumbnail handling
    if (typeof videoUrl === 'string') {
      const ytThumb = getYoutubeThumbnail(videoUrl);
      if (ytThumb) {
        setLocalThumb(ytThumb);
        setThumbLoading(false);
        return;
      }
    }

    let cancelled = false;
    const task = InteractionManager.runAfterInteractions(async () => {
      try {
        setThumbLoading(true);
        const uri = await resolveVideoUri(videoUrl);
        if (cancelled) return;

        for (const ms of [2000, 500, 0]) {
          try {
            const { uri: thumb, width, height } = await VideoThumbnails.getThumbnailAsync(uri, {
              time: ms,
              quality: 0.7,
            });
            if (!cancelled) {
              setLocalThumb(thumb);
              if (width && height && onRatioKnown) onRatioKnown(width / height);
            }
            break;
          } catch { /* try next timestamp */ }
        }
      } catch (e) {
        // Silent catch
      } finally {
        if (!cancelled) setThumbLoading(false);
      }
    });

    return () => {
      cancelled = true;
      task.cancel();
    };
  }, [videoUrl, propThumb]);

  const isYt = typeof videoUrl === 'string' && !!getYoutubeId(videoUrl);

  return (
    <View style={styles.thumbContainer}>
      {localThumb ? (
        <>
          <Image
            source={{ uri: localThumb }}
            style={StyleSheet.absoluteFillObject}
            resizeMode="cover"
          />
          {isYt && (
            <View style={styles.ytBadge} pointerEvents="none">
              <Ionicons name="logo-youtube" size={24} color="#FF0000" />
            </View>
          )}
        </>
      ) : (
        <View style={styles.thumbFallback}>
          {thumbLoading
            ? <ActivityIndicator color={COLORS.milky} size="large" />
            : <AppText style={styles.thumbFallbackText}>Video</AppText>
          }
        </View>
      )}
    </View>
  );
}



function CourseMediaPlayer({ videoUrl, height, onVideoEnd }: { videoUrl: string | number, height?: number, onVideoEnd?: () => void }) {
  const [resolvedUri, setResolvedUri] = useState<string | null>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    let cancelled = false;
    resolveVideoUri(videoUrl)
      .then(uri => { if (!cancelled) setResolvedUri(uri); })
      .catch(() => { });
    return () => { cancelled = true; };
  }, [videoUrl]);

  const player = useVideoPlayer(resolvedUri, (p) => {
    if (!p) return;
    p.loop = false;
    p.play();
  });

  useEffect(() => {
    if (!resolvedUri || !player) return;
    
    // Check initial status
    if (player.status === 'readyToPlay') {
      setIsVideoReady(true);
    } else {
      setIsVideoReady(false);
    }

    let sub: { remove(): void } | undefined;
    let endSub: { remove(): void } | undefined;
    try {
      sub = player.addListener('statusChange', (event: any) => {
        if (event?.status === 'readyToPlay') {
          setIsVideoReady(true);
          try { player.play(); } catch (e) { }
        } else if (event?.status === 'loading') {
          setIsVideoReady(false);
        }
      });
      endSub = player.addListener('playToEnd', () => {
        if (onVideoEnd) onVideoEnd();
      });
    } catch (e) {
      const t = setTimeout(() => { setIsVideoReady(true); try { player.play(); } catch { } }, 800);
      return () => clearTimeout(t);
    }
    return () => { 
      try { sub?.remove(); } catch { } 
      try { endSub?.remove(); } catch { } 
    };
  }, [resolvedUri, player, onVideoEnd]);

  useEffect(() => {
    return () => {
      try {
        player?.pause();
      } catch { }
    };
  }, [player]);

  useEffect(() => {
    if (!isFocused && player) {
      try {
        player.pause();
      } catch { }
    }
  }, [isFocused, player]);

  return (
    <View style={[
      styles.fullWidthContainer,
      height ? { aspectRatio: undefined, height } : { aspectRatio: 16 / 9 }
    ]}>
      <VideoView
        player={player}
        style={styles.fullWidthMedia}
        allowsPictureInPicture
        nativeControls
        contentFit="contain"
        fullscreenOptions={{ enable: true, orientation: 'landscape' }}
      />
      {(!resolvedUri || !isVideoReady) && (
        <View style={styles.playerLoadingOverlay} pointerEvents="none">
          <ActivityIndicator color={COLORS.milky} size="large" />
        </View>
      )}
    </View>
  );
}

const CourseMedia: React.FC<CourseMediaProps & { onVideoEnd?: () => void }> = ({ videoUrl, fullWidth, thumbnailUri, height, onVideoEnd }) => {
  const ytId = typeof videoUrl === 'string' ? getYoutubeId(videoUrl) : null;
  const isFocused = useIsFocused();

  if (fullWidth && videoUrl) {
    if (ytId) {
      return (
        <View style={[styles.fullWidthContainer, height ? { aspectRatio: undefined, height } : { aspectRatio: 16 / 9 }]}>
          <CustomYouTubePlayer videoId={ytId} height={height} onVideoEnd={onVideoEnd} isActive={isFocused} mode="course" />
        </View>
      );
    }
    return <CourseMediaPlayer videoUrl={videoUrl} height={height} onVideoEnd={onVideoEnd} />;
  }

  return <CourseMediaThumb videoUrl={videoUrl} thumbnailUri={thumbnailUri} />;
};

export default CourseMedia;

const styles = StyleSheet.create({
  thumbContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: COLORS.primary,
    overflow: 'hidden',
    position: 'relative',
  },
  ytBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  thumbFallback: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbFallbackText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
  fullWidthContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: COLORS.primary,
    position: 'relative',
    overflow: 'hidden',
  },
  fullWidthMedia: {
    width: '100%',
    height: '100%',
  },
  playerLoadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  }
});
