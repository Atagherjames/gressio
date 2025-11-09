import { CustomTabButtonProps } from '@/.expo/types/screen';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';



const ICON_SIZE = 24;

const CustomTabButton: React.FC<CustomTabButtonProps> = (props) => {
  const { icon: IconComponent, title, onPress, accessibilityState } = props;
  const focused =
    typeof accessibilityState?.selected !== "undefined"
      ? accessibilityState.selected
      : !!props["aria-selected"];

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: focused ? '#BFC3FF' : '#563CF9' }
        ]}
      >
        <IconComponent
          color={focused ? '#111827' : '#FFFFFF'}
          width={ICON_SIZE}
          height={ICON_SIZE}
        />
      </View>
      <Text style={[styles.label, { color: '#fff' }]} numberOfLines={1}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 64,
    flex: 1,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  label: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.6,
    textAlign: 'center',
  },
});

export default CustomTabButton;
