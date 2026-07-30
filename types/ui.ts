import { StyleProp, TextProps, ViewStyle } from 'react-native';

export interface GradientTextProps extends Omit<TextProps, 'style'> {
  text: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  textAnchor?: 'start' | 'middle' | 'end';
  style?: StyleProp<ViewStyle>;
}

export interface TabStore {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}
