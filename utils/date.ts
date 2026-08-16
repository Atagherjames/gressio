import { DateItem } from '@/types/timetable';

export const generateDates = (startDate: Date, numDays: number): DateItem[] => {
  const dates: DateItem[] = [];
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);

  // Start from a few days ago to give context
  start.setDate(start.getDate() - 3);

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  for (let i = 0; i < numDays; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);

    dates.push({
      date,
      dayStr: days[date.getDay()],
      dateNum: date.getDate().toString(),
    });
  }

  return dates;
};

export const isToday = (date: Date) => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

export const getMonthStr = (date: Date) => {
  return date.toLocaleDateString('en-US', { month: 'short' });
};

export const formatTime = (dateStr: string | Date) => {
  const date = new Date(dateStr);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const minStr = minutes < 10 ? '0' + minutes : minutes;
  return `${hours < 10 ? '0' + hours : hours}:${minStr} ${ampm}`;
};

export const generateAllHours = () => {
  const hours = [];
  for (let i = 0; i < 24; i++) {
    const period = i >= 12 ? 'pm' : 'am';
    let h = i % 12;
    if (h === 0) h = 12;
    hours.push(`${h} ${period}`);
  }
  return hours;
};

export const parseHourToDate = (baseDate: Date, hourStr: string) => {
  const d = new Date(baseDate);
  const [val, period] = hourStr.split(' ');
  let h = parseInt(val);
  if (period === 'pm' && h !== 12) h += 12;
  if (period === 'am' && h === 12) h = 0;
  d.setHours(h, 0, 0, 0);
  return d;
};
