/// <reference types="nativewind/types" />

declare module '*.svg' {
  import React from 'react';
  import { SvgProps } from 'react-native-svg';
  const content: React.FC<SvgProps>;
  export default content;
}

declare module '*assets/images/icons/*.svg' {
  import React from 'react';
  import { SvgProps } from 'react-native-svg';
  const content: React.FC<SvgProps>;
  export default content;
}

declare module '*types/screen' {
  export type SecureValue = any;
  export type Screen = any;
  export type Question = any;
  export type TopTab = any;
  export type Community = any;
  const content: any;
  export default content;
}
