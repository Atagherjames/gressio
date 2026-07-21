// CourseMedia.tsx
import AppText from '@/components/ui/AppText';
import { useVideoPlayer, VideoView } from 'expo-video';
import * as VideoThumbnails from 'expo-video-thumbnails';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  View,
} from 'react-native';

type Props = {
  videoUrl?: string;
  fullWidth?: boolean;
  thumbnailUri?: string;
};

const CourseMedia: React.FC<Props> = ({ videoUrl, fullWidth, thumbnailUri }) => {
  const [localThumbUri, setLocalThumbUri] = useState<string | null>(thumbnailUri ?? null);
  const [loadingThumb, setLoadingThumb] = useState(false);

  // Only create player in fullWidth mode (detail/preview screen)
  const player = useVideoPlayer(
    fullWidth && videoUrl ? videoUrl : null,
    (p) => {
      if (!p) return;
      p.loop = true;
      p.play();
    }
  );

  // Generate thumbnail when NOT fullWidth and we don't already have one
  useEffect(() => {
    if (fullWidth || localThumbUri || !videoUrl) return;

    let mounted = true;
    const generate = async () => {
      try {
        setLoadingThumb(true);
        const { uri } = await VideoThumbnails.getThumbnailAsync(videoUrl, {
          time: 9000,
        });
        if (mounted) setLocalThumbUri(uri);
      } catch (e) {
        console.warn('Thumbnail error', e);
      } finally {
        if (mounted) setLoadingThumb(false);
      }
    };

    generate();
    return () => {
      mounted = false;
    };
  }, [videoUrl, fullWidth, localThumbUri]);

  // FULL-WIDTH: actual video only
  if (fullWidth) {
    return (
      <View style={styles.fullWidthContainer}>
        <VideoView
          style={[styles.media, styles.fullWidthMedia]}
          player={player}
          allowsPictureInPicture
          nativeControls={true}
          contentFit="cover"
        />
      </View>
    );
  }

  // GRID: thumbnail only
  return (
    <View style={styles.media}>
      {loadingThumb && <ActivityIndicator style={StyleSheet.absoluteFillObject} />}
      {localThumbUri ? (
        <Image
          source={{ uri: localThumbUri }}
          style={StyleSheet.absoluteFillObject}
          resizeMode="cover"
        />
      ) : (
        // Fallback placeholder if thumbnail fails
        <View style={styles.thumbFallback}>
          <AppText style={styles.thumbFallbackText}>Video</AppText>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  media: {
    width: '100%',
    height: 90,
    backgroundColor: '#eee',
    overflow: 'hidden',
  },
  fullWidthContainer: {
    width: '100%',
    height: 140,
    position: 'relative',
  },
  fullWidthMedia: {
    width: '100%',
    height: '100%',
  },
  thumbFallback: {
    flex: 1,
    backgroundColor: '#444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbFallbackText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default CourseMedia;
