export interface TimetableEvent {
  id: string;
  userId?: string;
  title: string;
  tag?: string;
  topic?: string;
  venue?: string;
  date: string | Date;
  startTime: string | Date;
  endTime: string | Date;
  color?: string;
}

export interface DateItem {
  date: Date;
  dayStr: string;
  dateNum: string;
}

export interface DateSelectorProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  variant?: 'default' | 'transparent';
  activeColor?: string;
  textColor?: string;
}

export interface CreateTimetableModalProps {
  visible: boolean;
  onClose: () => void;
  selectedDate: Date;
}

export interface TimetableCardProps {
  event: TimetableEvent;
}

