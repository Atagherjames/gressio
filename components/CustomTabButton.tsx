// CustomTabButton.tsx
import { CustomTabButtonProps } from '@/types/screen';
import { FONTS } from '@/constants/font';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';

const ICON_SIZE = 22;

const CustomTabButton: React.FC<CustomTabButtonProps> = (props) => {
  const { icon: IconComponent, title, onPress, accessibilityState } = props;
  const focused =
    typeof accessibilityState?.selected !== 'undefined'
      ? accessibilityState.selected
      : !!props['aria-selected'];

  const color = focused ? COLORS.tabIconActive : COLORS.white;

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View style={styles.innerWrapper}>
        <IconComponent
          color={color}
          width={ICON_SIZE}
          height={ICON_SIZE}
        />
        <AppText style={[styles.label, { color }]} numberOfLines={1} adjustsFontSizeToFit>
          {title}
        </AppText>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 70, 
    minWidth: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4, 
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
    textAlign: 'center',
    fontFamily: FONTS.opensan,
  },
});

export default CustomTabButton;
