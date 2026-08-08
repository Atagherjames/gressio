import React from 'react';
import { Stop, LinearGradient as SvgLinearGradient } from 'react-native-svg';

interface HeroGradientProps {
  id: string;
}

export default function HeroGradient({ id }: HeroGradientProps) {
  return (
    <SvgLinearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
      <Stop offset="0%" stopColor="#563CF9" />
      <Stop offset="100%" stopColor="#E8083E" />
    </SvgLinearGradient>
  );
}
