export interface ClipsHeaderProps {
  onCreatePress?: () => void;
  activeTab?: 'for_you' | 'friend' | 'inbox';
  onTabPress?: (tab: 'for_you' | 'friend' | 'inbox') => void;
}

export interface ClipItemProps {
  item: any;
  isActive: boolean;
  onCommentPress: (id: string) => void;
  height?: number;
  bottomPadding?: number;
}

export interface CreateClipSheetProps {
  onClose: () => void;
}

export interface ClipRightSidebarProps {
  liked: boolean;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  onLike: () => void;
  onComment: () => void;
  onShare: () => void;
  onDownload?: () => void;
  bottomPadding?: number;
}

export interface ClipBottomInfoProps {
  item: any;
  currentUserId?: string | number | null;
  isFollowing: boolean;
  onFollowToggle: (username: string) => void;
  bottomPadding?: number;
}
