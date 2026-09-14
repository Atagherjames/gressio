/**
 * YouTube utility helpers for parsing links, extracting video IDs,
 * generating thumbnails, and constructing embed URLs.
 */

export const getYoutubeId = (url?: string | null): string | null => {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();

  // Matches:
  // - https://www.youtube.com/watch?v=ID
  // - https://m.youtube.com/watch?v=ID
  // - https://youtu.be/ID
  // - https://www.youtube.com/shorts/ID
  // - https://youtube.com/shorts/ID?feature=share
  // - https://www.youtube.com/embed/ID
  // - https://www.youtube.com/live/ID
  // - https://youtube.com/v/ID
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts|live)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
  const match = trimmed.match(regExp);
  return match ? match[1] : null;
};

export const isYoutubeUrl = (url?: string | null): boolean => {
  return !!getYoutubeId(url);
};

export const getYoutubeThumbnail = (urlOrId?: string | null, quality: 'hq' | 'max' = 'hq'): string | null => {
  if (!urlOrId) return null;
  const id = urlOrId.length === 11 ? urlOrId : getYoutubeId(urlOrId);
  if (!id) return null;
  return quality === 'max'
    ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg`
    : `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
};
