import AppText from '@/components/ui/AppText';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, Rect } from 'react-native-svg';

import { ClipsHeaderProps } from '@/types/clips';

const ClipsHeader = ({ onCreatePress, activeTab = 'for_you', onTabPress }: ClipsHeaderProps = {}) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.topNav, { paddingTop: 16, paddingBottom: 12 }]} pointerEvents="box-none">
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <SharedGradient id="headerGrad" />
        </Defs>
        <Rect width="100%" height="100%" fill="url(#headerGrad)" opacity={0.9} />
      </Svg>

      <TouchableOpacity 
        style={[styles.topTab, activeTab === 'for_you' ? styles.topTabActive : styles.topTabInactive]} 
        onPress={() => onTabPress?.('for_you')}
      >
        <AppText style={activeTab === 'for_you' ? styles.topTabTextActive : styles.topTabTextInactive}>For you</AppText>
        <Ionicons name="home" size={14} color={COLORS.black} style={styles.tabIcon} />
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.topTab, activeTab === 'friend' ? styles.topTabActive : styles.topTabInactive]} 
        onPress={() => onTabPress?.('friend')}
      >
        <AppText style={activeTab === 'friend' ? styles.topTabTextActive : styles.topTabTextInactive}>Friend</AppText>
        <Ionicons name="people" size={14} color={COLORS.black} style={styles.tabIcon} />
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.topTab, activeTab === 'inbox' ? styles.topTabActive : styles.topTabInactive]}
        onPress={() => onTabPress?.('inbox')}
      >
        <AppText style={activeTab === 'inbox' ? styles.topTabTextActive : styles.topTabTextInactive}>Inbox</AppText>
        <Ionicons name="bookmark" size={14} color={COLORS.black} style={styles.tabIcon} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.createBtn}
        onPress={onCreatePress}
      >
        <AppText style={styles.createText}>Create</AppText>
        <Ionicons name="add" size={16} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 6,
  },
  topTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  topTabActive: {
    backgroundColor: COLORS.blueLightest,
  },
  topTabInactive: {
    backgroundColor: COLORS.white,
  },
  topTabTextActive: {
    color: COLORS.black,
    fontSize: 12,
    fontFamily: 'Inter-Bold',
  },
  topTabTextInactive: {
    color: COLORS.black,
    fontSize: 12,
    fontFamily: 'Inter-Bold',
  },
  tabIcon: {
    marginLeft: 6,
  },
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
    backgroundColor: COLORS.pinkRed,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    gap: 4,
  },
  createText: {
    color: COLORS.white,
    fontSize: 12,
    fontFamily: 'Inter-Bold',
  },
});

export default ClipsHeader;
