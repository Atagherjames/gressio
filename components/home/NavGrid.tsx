import SharedGradient from '@/components/ui/SharedGradient';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Defs, Rect } from 'react-native-svg';

import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useRouter } from 'expo-router';

// Import Icons
import BuyAndSellIcon from '@/components/icons/BuyAndSell';
import CampusNewsIcon from '@/components/icons/CampusNews';
import CommunityIcon from '@/components/icons/Community';
import MySpaceIcon from '@/components/icons/MySpace';
import StudyCenterIcon from '@/components/icons/StudyCenter';
import { Ionicons } from '@expo/vector-icons';

const NAV_ITEMS = [
  { id: 'news', title: 'CAMPUS NEWS', icon: CampusNewsIcon, route: '/(tabs)/news' },
  { id: 'lecture', title: 'LECTURE', icon: StudyCenterIcon, route: '/(tabs)/material' },
  { id: 'community', title: 'COMMUNITY', icon: CommunityIcon, route: '/(tabs)/community' },
  { id: 'play', title: 'PLAY', icon: null, route: '/(tabs)/community/clips' },
  { id: 'myspace', title: 'MY SPACE', icon: MySpaceIcon, route: '/(tabs)/space' },
  { id: 'buysell', title: 'BUY & SELL', icon: BuyAndSellIcon, route: '/(tabs)/(marketplace)' },
];

export default function NavGrid() {
  const router = useRouter();

  const handlePress = (route: string | null) => {
    if (route) {
      router.push(route as any);
    }
  };

  return (
    <View style={styles.grid}>
      {NAV_ITEMS.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => handlePress(item.route)}
        >
          <View style={styles.iconContainer}>
            <Svg height="100%" width="100%" style={StyleSheet.absoluteFillObject}>
              <Defs>
                <SharedGradient id={`grad-${item.id}`} />
              </Defs>
              <Rect width="100%" height="100%" rx="12" ry="12" fill={`url(#grad-${item.id})`} />
            </Svg>

            {item.icon ? (
              <item.icon color={COLORS.white} width={36} height={36} />
            ) : (
              <Ionicons name="play" size={36} color={COLORS.white} />
            )}
          </View>
          <AppText style={styles.label}>{item.title}</AppText>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20,
    gap: 12,
  },
  card: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    width: '100%',
    aspectRatio: 1.2,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    overflow: 'hidden',
  },
  label: {
    fontSize: 10,
    fontFamily: FONTS.opensan,
    fontWeight: '800',
    color: COLORS.primary,
    textAlign: 'center',
  },
});
