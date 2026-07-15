import CustomTabButton from '@/components/CustomTabButton';
import ExploreIcon from '@/components/icons/Explore';
import HomeIcon from '@/components/icons/Home';
import MaterialIcon from '@/components/icons/Materials';
import SpaceIcon from '@/components/icons/Space';
import { pagesToHideTabBar } from '@/constants/data';
import { FONTS } from '@/constants/font';
import type { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { Tabs, useSegments } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


// Custom tab bar background
function CustomTabBarBackground() {
  return <View style={styles.tabBarBg} />;
}


export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const segments = useSegments();
  const current = segments[segments.length - 1];
  const hideTabBar = pagesToHideTabBar.includes(current as string);

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: [
          styles.tabBarStyle,
          {
            bottom: insets.bottom + (Platform.OS === 'ios' ? 20 : 10),
            display: hideTabBar ? 'none' : 'flex',
          },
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
        listeners={({ navigation, route }) => ({
          tabPress: () => {
            const state = navigation.getState();
            const tabRoute = state?.routes?.find((r: any) => r.key === route.key);
            if (tabRoute?.state && tabRoute.state.index !== undefined && tabRoute.state.index > 0) {
              navigation.popToTop();
            }
          },
        })}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'EXPLORE',
          tabBarButton: (props: BottomTabBarButtonProps) => (
            <CustomTabButton icon={ExploreIcon} title="EXPLORE" {...props} />
          ),
        }}
        listeners={({ navigation, route }) => ({
          tabPress: () => {
            const state = navigation.getState();
            const tabRoute = state?.routes?.find((r: any) => r.key === route.key);
            if (tabRoute?.state && tabRoute.state.index !== undefined && tabRoute.state.index > 0) {
              navigation.popToTop();
            }
          },
        })}
      />
    </Tabs>
  );
}


const styles = StyleSheet.create({
  tabBarBg: {
    flex: 1,
    marginLeft: 10,
    marginRight: 10,
    backgroundColor: '#111827',
    borderRadius: 20,
    fontFamily: FONTS.opensan,
  },
  tabBarStyle: {
    backgroundColor: 'transparent',
    borderTopWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
    position: 'absolute',
    paddingHorizontal: 30,
    height: 70,
    left: 0,
    right: 0,
    fontFamily: FONTS.opensan,
  },
});
