import CustomTabButton from '@/components/CustomTabButton';
import ExploreIcon from '@/components/icons/Explore';
import HomeIcon from '@/components/icons/Home';
import MaterialIcon from '@/components/icons/Materials';
import SpaceIcon from '@/components/icons/Space';
import type { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';

function CustomTabBarBackground() {
  return <View style={styles.tabBarBg} />;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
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
        name="explore/index"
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
    bottom: Platform.OS === 'ios' ? 34 : 24,
    backgroundColor: '#232742',
    borderRadius: 40,
    height: 82,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 0,
    overflow: 'visible',
  },
  tabBarBg: {
    flex: 1,
    backgroundColor: '#232742',
    borderRadius: 40,
  },
});
