
import CustomTabButton from '@/components/CustomTabButton';
import ExploreIcon from '@/components/icons/Explore';
import HomeIcon from '@/components/icons/Home';
import MaterialIcon from '@/components/icons/Materials';
import SpaceIcon from '@/components/icons/Space';
import type { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function CustomTabBarBackground() {
  return <View style={styles.tabBarBg} />;
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: [
          styles.tabBar,
          { bottom: insets.bottom + (Platform.OS === 'ios' ? 20 : 10) },
        ],
        tabBarBackground: CustomTabBarBackground,
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'HOME',
          tabBarButton: (props: BottomTabBarButtonProps) => (
            <CustomTabButton icon={HomeIcon} title="HOME" {...props} />
          ),
        }}
      />
      <Tabs.Screen
        name="material"
        options={{
          title: 'MATERIALS',
          tabBarButton: (props: BottomTabBarButtonProps) => (
            <CustomTabButton icon={MaterialIcon} title="MATERIALS" {...props} />
          ),
        }}
      />
      <Tabs.Screen
        name="space"
        options={{
          title: 'MY SPACE',
          tabBarButton: (props: BottomTabBarButtonProps) => (
            <CustomTabButton icon={SpaceIcon} title="MY SPACE" {...props} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'EXPLORE',
          tabBarButton: (props: BottomTabBarButtonProps) => (
            <CustomTabButton icon={ExploreIcon} title="EXPLORE" {...props} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    height: 82,
    backgroundColor: '#232742',
    borderRadius: 40,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start', 
    justifyContent: 'space-around', 
    borderTopWidth: 0,
    overflow: 'visible',
    zIndex: 20,
  },
  tabBarBg: {
    flex: 1,
    backgroundColor: '#232742',
    borderRadius: 40,
  },
});
