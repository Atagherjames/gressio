import { CourseCardProps as BaseCourseCardProps } from './screen';

export interface HorizontalCourseCardProps {
  title: string;
  author: string;
  price: string;
  duration: string;
  thumbnailUrl?: string;
  onPress?: () => void;
}

export type CourseCardComponentProps = BaseCourseCardProps & { 
  fullWidth?: boolean;
  onPress?: () => void;
};
