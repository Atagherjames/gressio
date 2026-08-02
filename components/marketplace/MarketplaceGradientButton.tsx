import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { Svg, Defs, Rect } from 'react-native-svg';
import SharedGradient from '@/components/ui/SharedGradient';
import Spinner from 'react-native-loading-spinner-overlay';

interface MarketplaceGradientButtonProps {
  title: string;
  onPress: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  style?: any;
}

export default function MarketplaceGradientButton({
  title,
  onPress,
  isLoading = false,
  disabled = false,
  style,
}: MarketplaceGradientButtonProps) {
  return (
    <>
      <Spinner visible={isLoading} color={COLORS.primary} />
      <TouchableOpacity 
        style={[styles.container, style]} 
        onPress={onPress} 
        disabled={disabled || isLoading}
      >
        <View style={[styles.gradientWrapper, (disabled || isLoading) && styles.disabled]}>
          {!(disabled || isLoading) && (
            <Svg height="100%" width="100%" style={StyleSheet.absoluteFillObject}>
              <Defs>
                <SharedGradient id={`grad-${title.replace(/\s+/g, '')}`} />
              </Defs>
              <Rect width="100%" height="100%" fill={`url(#grad-${title.replace(/\s+/g, '')})`} />
            </Svg>
          )}
          <AppText style={styles.text}>{title}</AppText>
        </View>
      </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 30,
    overflow: 'hidden',
  },
  gradientWrapper: {
    height: 55,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  disabled: {
    backgroundColor: COLORS.grey,
  },
  text: {
    fontWeight: 'bold',
    fontSize: 16,
    color: COLORS.white,
  },
});
