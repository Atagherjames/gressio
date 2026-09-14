import { useState, useEffect } from 'react';
import { InteractionManager } from 'react-native';
import { Asset } from 'expo-asset';
import * as VideoThumbnails from 'expo-video-thumbnails';
import { getYoutubeThumbnail } from '@/utils/youtube';

const MAX_CONCURRENT = 2;
let running = 0;
const queue: Array<() => void> = [];

function acquireThumbSlot(): Promise<void> {
  return new Promise((resolve) => {
    if (running < MAX_CONCURRENT) {
      running++;
      resolve();
    } else {
      queue.push(() => { running++; resolve(); });
    }
  });
}

function releaseThumbSlot() {
  running--;
  if (queue.length > 0) {
    const next = queue.shift()!;
    next();
  }
}

export function useVideoThumbnail(source: any) {
  const [thumbnailUri, setThumbnailUri] = useState<string | null>(null);
  const [thumbLoading, setThumbLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    if (!source) {
       setThumbLoading(false);
       return;
    }

    // Check if source is a YouTube link
    if (typeof source === 'string') {
      const ytThumb = getYoutubeThumbnail(source);
      if (ytThumb) {
        setThumbnailUri(ytThumb);
        setThumbLoading(false);
        return;
      }
    }

    const task = InteractionManager.runAfterInteractions(async () => {
      await acquireThumbSlot();
      if (cancelled) {
        releaseThumbSlot();
        return;
      }
      try {
        setThumbLoading(true);

        let uri = source;

        if (typeof source === 'number') {
          const asset = await Asset.fromModule(source).downloadAsync();
          if (cancelled) return;
          uri = asset.localUri ?? asset.uri;
        }

        if (!uri) return;

        for (const ms of [2000, 500, 0]) {
          try {
            const { uri: thumb } = await VideoThumbnails.getThumbnailAsync(uri, { time: ms, quality: 0.6 });
            if (!cancelled) setThumbnailUri(thumb);
            break;
          } catch (thumbErr) {
          }
        }
      } catch (e) {
      } finally {
        releaseThumbSlot();
        if (!cancelled) setThumbLoading(false);
      }
    });

    return () => {
      cancelled = true;
      task.cancel();
    };
  }, [source]);

  return { thumbnailUri, thumbLoading };
}
