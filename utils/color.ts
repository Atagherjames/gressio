import COLORS from '@/constants/colors';

export const getColorString = (color?: string) => {
  switch (color?.toLowerCase()) {
    case 'pink':
    case 'red':
      return COLORS.pinkRed;
    case 'purple':
      return COLORS.bluePurple;
    case 'blue':
      return COLORS.primary;
    case 'black':
    case 'dark':
      return COLORS.textDark;
    default:
      return COLORS.bluePurple; // Default color
  }
};
