import StudyCenterIcon from '@/components/icons/StudyCenter';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import type { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Defs, Stop, LinearGradient as SvgLinearGradient } from 'react-native-svg';

export default function CenterTabButton(props: BottomTabBarButtonProps) {
  const { accessibilityState, onPress } = props;
  const focused =
    typeof accessibilityState?.selected !== 'undefined'
      ? accessibilityState.selected
      : !!props['aria-selected'];

  return (
    <TouchableOpacity
      style={styles.centerBtnContainer}
      activeOpacity={0.85}
      onPress={onPress}
    >
      {focused ? (
        <View style={styles.centerIconWrapper}>
          <Svg height="60" width="60" style={{ position: 'absolute' }}>
            <Defs>
              <SvgLinearGradient id="centerGrad" x1="100%" y1="0%" x2="-50%" y2="150%">
                <Stop offset="8.08%" stopColor={COLORS.tabBgGradient[0]} />
                <Stop offset="100%" stopColor={COLORS.tabBgGradient[1]} />
              </SvgLinearGradient>
            </Defs>
            <Circle cx="30" cy="30" r="30" fill="url(#centerGrad)" />
          </Svg>
          <StudyCenterIcon width={25} height={29} color={COLORS.white} />
        </View>
      ) : (
        <View style={[styles.centerIconWrapper, { backgroundColor: COLORS.studyIconBg }]}>
          <StudyCenterIcon width={25} height={29} color={COLORS.white} />
        </View>
      )}
      <AppText style={[styles.centerLabel, { color: focused ? COLORS.tabIconActive : COLORS.white }]} numberOfLines={1} adjustsFontSizeToFit>
        STUDY
      </AppText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  centerBtnContainer: {
    flex: 1,
    height: 70,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 16,
    position: 'relative',
  },
  centerIconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: -35,
    shadowColor: COLORS.studyIconShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  centerLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
    textAlign: 'center',
    fontFamily: FONTS.opensan,
    marginTop: 4,
  },
});
