export interface ClipsHeaderProps {
  onCreatePress?: () => void;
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
