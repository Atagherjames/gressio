import COLORS from '@/constants/colors';
import { GradientTextProps } from '@/types/ui';
import React, { useMemo } from 'react';
import { View } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';

export default function GradientText({
  text,
  fontSize = 10,
  fontFamily = 'OpenSans-Bold',
  fontWeight = 'bold',
  textAnchor = 'middle',
  style,
}: GradientTextProps) {

  const gradientId = useMemo(() => `grad-${Math.random().toString(36).substring(2, 10)}`, []);

  const approximateWidth = text.length * (fontSize * 0.75);
  const approximateHeight = fontSize * 1.5;

  const getX = () => {
    if (textAnchor === 'start') return '0';
    if (textAnchor === 'end') return '100%';
    return '50%';
  };

  return (
    <View style={style}>
      <Svg height={approximateHeight} width={approximateWidth}>
        <Defs>
          <LinearGradient
            id={gradientId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2={approximateWidth}
            y2={approximateHeight}
          >
            <Stop offset="0%" stopColor={COLORS.tabBgGradient[1]} />
            <Stop offset="100%" stopColor={COLORS.tabBgGradient[0]} />
          </LinearGradient>
        </Defs>
        <SvgText
          fill={`url(#${gradientId})`}
          fontSize={fontSize}
          fontFamily={fontFamily}
          fontWeight={fontWeight}
          x={getX()}
          y={approximateHeight / 2 + fontSize * 0.35}
          textAnchor={textAnchor}
        >
          {text}
        </SvgText>
      </Svg>
    </View>
  );
}