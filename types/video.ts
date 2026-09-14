export interface VideoItem {
  id: number;
  title: string;
  sub: string;
  time: string;
  views: string;
  source: any;
}

export interface VideoPlayerCardProps {
  item: VideoItem;
  isActive: boolean;
  onActivate: () => void;
}

export interface CourseMediaProps {
  videoUrl?: string | number;
  fullWidth?: boolean;
  thumbnailUri?: string;
  height?: number;
}

export interface CustomYouTubePlayerProps {
  videoId: string;
  isActive: boolean;
  thumbnailUrl?: string;
  height?: number;
  width?: number;
  mode?: 'clip' | 'course';
  onVideoEnd?: () => void;
}
