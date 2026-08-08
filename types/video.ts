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
  /** Remote URL string or local require() asset number */
  videoUrl?: string | number;
  /** When true renders the live video player; when false renders a thumbnail */
  fullWidth?: boolean;
  /** Pre-supplied thumbnail URI — skips generation if provided */
  thumbnailUri?: string;
  /** Optional custom height for the fullWidth player container */
  height?: number;
}
