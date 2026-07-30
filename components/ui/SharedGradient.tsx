import COLORS from '@/constants/colors';
import React from 'react';
import { Stop, LinearGradient as SvgLinearGradient } from 'react-native-svg';

interface SharedGradientProps {
  id: string;
}

export default function SharedGradient({ id }: SharedGradientProps) {
  return (
    <SvgLinearGradient id={id} x1="100%" y1="0%" x2="-50%" y2="150%">
      <Stop offset="40%" stopColor={COLORS.tabBgGradient[0]} />
      <Stop offset="100%" stopColor={COLORS.tabBgGradient[1]} />
    </SvgLinearGradient>
  );
}
