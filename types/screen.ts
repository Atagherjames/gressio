import { UserRole } from '@/store/auth';
import type { ReactNode } from 'react';
import type {
  ImageStyle,
  StyleProp, ViewStyle
} from 'react-native';

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  text: string;
  options: QuestionOption[];
  correctId: string;
}

export type SecureValue = string | number | boolean | object | null;

export interface ButtonConfig {
  label: string;
  icon: ReactNode;
  screen?: string;
}

export interface SplashProps {
  onFinish?: () => void;
}

export interface OnboardingPageProps {
  bgColor: string;
  image: any;
  title: string;
  description: string;
}

export type TopTab = 'trends' | 'community';

export interface Community {
  id: string;
  name: string;
  members: number;
  avatar: any;
  coverImage?: any;
  isJoined?: boolean;
}

export interface AvatarProps {
  uri?: string | null;
  source?: any;
  size?: number;
  iconSize?: number;
  style?: StyleProp<ImageStyle & ViewStyle>;
  backgroundColor?: string;
  iconColor?: string;
}


export interface CommunityCardProps {
  community: Community;
  onPress: () => void;
  onJoin?: () => void;
}

export interface CommunityListProps {
  activeTab: TopTab;
  data: Community[];
  tabBarHeight: number;
  onOpenCommunity: (id: string) => void;
  onJoinCommunity?: (id: string) => void;
  searchQuery?: string;
  onSearchChange?: (text: string) => void;
}

export interface TrendPostCardProps {
  id: string;
  authorId?: string;
  name: string;
  username: string;
  profileImg: any;
  text: string;
  mediaUrls?: string[];
  likeCount: number;
  commentCount: number;
  shareCount?: number;
  isLiked?: boolean;
  disableNavigation?: boolean;
  communityId?: string;
}

export interface ScreenWrapperProps {
  children?: ReactNode;
  statusBarStyle?: 'light' | 'dark' | 'auto';
  statusBarBg?: string;
  bg?: string;
  style?: StyleProp<ViewStyle>;
}

export interface ChatPreview {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  avatar: any;
  isOnline?: boolean;
}

export interface CustomInputProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  icon?: any;
  secureTextEntry?: boolean;
  onIconPress?: () => void;
  keyboardType?: any;
  style?: StyleProp<ViewStyle | any>;
  maxLength?: number;
  multiline?: boolean;
  editable?: boolean;
  error?: string;
  onBlur?: () => void;
  InputComponent?: any;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoCorrect?: boolean;
}

export interface AppHeaderProps {
  title?: string;
  right?: ReactNode;
  backgroundColor?: string;
  titleColor?: string;
  left?: ReactNode;
  showBack?: boolean;
  isGradient?: boolean;
  rightContainerStyle?: StyleProp<ViewStyle>;
}

export interface ProfileTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tabs: string[];
}

export interface Post {
  id: string;
  profileImg: any;
  username: string;
  handle: string;
  text: string;
  images?: any[];
  likes?: number;
  comments?: number;
  shares?: number;
}

export interface ProfileHeaderProps {
  userId?: string;
  username: string;
  bio?: string;
  followers?: number | string;
  following?: number | string;
  likes?: number | string;
  profilePic?: any;
  isFollowing?: boolean;
  isOwnProfile?: boolean;
  onFollowToggle?: () => void;
  onMessagePress?: () => void;
}

export interface Clip {
  id: string;
  image: any;
  views?: string | number;
}

export interface ProfileClipsProps {
  clips: Clip[];
}

export interface LoginRequiredModalProps {
  visible: boolean;
  onClose: () => void;
  onLoginPress?: () => void;
}

export interface ComingSoonModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}

export interface StudyReminderModalProps {
  visible: boolean;
  onClose: () => void;
  onResumeStudy: () => void;
  onSnooze?: () => void;
  minutesAway?: number;
}

export interface Pdf {
  id: string;
  code?: string;
  title: string;
  date?: string;
  [key: string]: any;
}

export type DownloadsTab = 'PDFs' | 'Images' | 'Videos' | string;

export interface CustomTabButtonProps {
  icon?: any;
  title?: string;
  tabName?: string;
  onPress?: (e?: any) => void;
  accessibilityState?: any;
  'aria-selected'?: boolean;
  [key: string]: any;
}

export interface Course {
  id: string | number;
  title: string;
  label?: string;
  videoUrl?: string;
  thumbnailUri?: any;
  [key: string]: any;
}

export interface CourseCardProps {
  course: Course;
}

export interface NoteType {
  id: string;
  title: string;
  subtitle: string;
  bg: string;
  icon: ReactNode;
  screen?: string;
}

export interface QuizResultsModalProps {
  visible: boolean;
  onClose: () => void;
  score: number;
  totalQuestions: number;
  totalQuizzesThisMonth: number;
  questionsAttempted: number;
  progress: number;
}

export interface ClipCommentsSheetProps {
  postId: string;
  onClose: () => void;
}

export interface AuthContextType {
  signInWithGoogle: (accountType?: UserRole) => Promise<void>;
  signOut: () => Promise<void>;
  isGoogleLoading: boolean;
}