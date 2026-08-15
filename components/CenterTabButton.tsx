import StudyCenterIcon from '@/components/icons/StudyCenter';
import AppText from '@/components/ui/AppText';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import type { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTabStore } from '@/store/tabStore';
import Svg, { Circle, Defs } from 'react-native-svg';

export default function CenterTabButton(props: BottomTabBarButtonProps & { tabName?: string }) {
  const { accessibilityState, onPress, tabName } = props;
  const { activeTab } = useTabStore();

  const navigatorFocused =
    typeof accessibilityState?.selected !== 'undefined'
      ? accessibilityState.selected
      : !!props['aria-selected'];

  const focused = navigatorFocused || (tabName ? activeTab === tabName : false);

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
              <SharedGradient id="centerGrad" />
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
