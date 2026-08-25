import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

const PlayIcon = (props: SvgProps) => (
  <Svg width="35" height="35" viewBox="0 0 35 35" fill="none" {...props}>
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0 9.11988V25.7047C0 30.4219 6.68089 38.3194 18.0363 31.8093C27.5133 26.3877 34.0235 25.3419 34.0235 16.5478C34.0235 9.31197 26.0192 6.98538 18.4205 2.6524C7.15048 -3.77236 0 2.69512 0 9.11988Z"
      fill={props.color || "white"}
    />
  </Svg>
);

export default PlayIcon;
