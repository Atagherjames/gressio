// CustomTabButton.tsx
import { CustomTabButtonProps } from '@/.expo/types/screen';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ICON_SIZE = 24;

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
        <Text style={styles.label} numberOfLines={1}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 82, // Match the tab bar height for perfect vertical alignment
    minWidth: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4, // spacing between icon and label
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.6,
    textAlign: 'center',
    color: '#fff',
  },
});

export default CustomTabButton;
