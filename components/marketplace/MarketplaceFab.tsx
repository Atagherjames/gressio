import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { Svg, Defs, Rect } from 'react-native-svg';
import SharedGradient from '@/components/ui/SharedGradient';

export default function MarketplaceFab() {
  return (
    <TouchableOpacity style={styles.fab} onPress={() => router.navigate('/(tabs)/(marketplace)/sell')}>
      <View style={styles.fabGradient}>
        <Svg height="100%" width="100%" style={StyleSheet.absoluteFillObject}>
          <Defs>
            <SharedGradient id="fabGrad" />
          </Defs>
          <Rect width="100%" height="100%" fill="url(#fabGrad)" />
        </Svg>
        <Ionicons name="add" size={24} color={COLORS.white} />
        <AppText style={styles.fabText}>SELL A PRODUCT</AppText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 90, // Positioned above the tab bar
    right: 20,
    borderRadius: 30,
    elevation: 5,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  fabGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 30,
    overflow: 'hidden',
  },
  fabText: { fontWeight: 'bold', fontSize: 16, color: COLORS.white, marginLeft: 8 },
});
