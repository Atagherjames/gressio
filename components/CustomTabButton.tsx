// CustomTabButton.tsx
import { CustomTabButtonProps } from '@/types/screen';
import { FONTS } from '@/constants/font';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';

const ICON_SIZE = 22;

const CustomTabButton: React.FC<CustomTabButtonProps> = (props) => {
  const { icon: IconComponent, title, onPress, accessibilityState } = props;
  const focused =
    typeof accessibilityState?.selected !== 'undefined'
      ? accessibilityState.selected
      : !!props['aria-selected'];

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View style={styles.innerWrapper}>
        <View
          style={[
            styles.iconCircle,
            { backgroundColor: focused ? '#BFC3FF' : '#563CF9' },
          ]}
        >
          <IconComponent
            color={focused ? '#111827' : '#FFFFFF'}
            width={ICON_SIZE}
            height={ICON_SIZE}
          />
        </View>
        <AppText style={styles.label} numberOfLines={1}>
          {title}
        </AppText>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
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
  iconCircle: {
    width: 35,
    height: 35,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
    textAlign: 'center',
    color: '#fff',
    fontFamily: FONTS.opensan,
  },
});

export default CustomTabButton;
