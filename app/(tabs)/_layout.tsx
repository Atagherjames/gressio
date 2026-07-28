import CenterTabButton from '@/components/CenterTabButton';
import CustomTabButton from '@/components/CustomTabButton';
import CommunityIcon from '@/components/icons/Community';
import HomeIcon from '@/components/icons/Home';
import MySpaceIcon from '@/components/icons/MySpace';
import ProfileIcon from '@/components/icons/Profile';
import COLORS from '@/constants/colors';
import { pagesToHideTabBar } from '@/constants/data';
import type { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { Tabs, useSegments } from 'expo-router';
import React from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, Path, Stop, LinearGradient as SvgLinearGradient } from 'react-native-svg';

// Configuration for Tabs
const TAB_SCREENS = [
    { name: 'index', title: 'HOME', icon: HomeIcon },
    { name: 'space', title: 'MY SPACE', icon: MySpaceIcon },
    { name: 'material', title: 'STUDY', isCenter: true },
    { name: 'explore', title: 'COMMUNITY', icon: CommunityIcon },
    { name: 'profile', title: 'PROFILE', icon: ProfileIcon },
];

function CustomTabBarBackground() {
    const { width } = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const W = width;
    const H = 70 + insets.bottom;
    const R = 20;
    const cx = W / 2;
    const dipDepth = 28;
    const dipWidth = 45;
    const flatWidth = 20;

    const curveRadius = 5;

    const path = `
    M ${R} 0
    L ${cx - dipWidth - curveRadius} 0
    C ${cx - dipWidth + curveRadius} 0, ${cx - flatWidth - 10} ${dipDepth}, ${cx - flatWidth} ${dipDepth}
    L ${cx + flatWidth} ${dipDepth}
    C ${cx + flatWidth + 10} ${dipDepth}, ${cx + dipWidth - curveRadius} 0, ${cx + dipWidth + curveRadius} 0
    L ${W - R} 0
    Q ${W} 0, ${W} ${R}
    L ${W} ${H}
    L 0 ${H}
    L 0 ${R}
    Q 0 0, ${R} 0
    Z
  `;

    return (
        <View style={styles.tabBarBgWrapper}>
            <Svg height={H} width={W}>
                <Defs>
                    <SvgLinearGradient id="tabGrad" x1="100%" y1="0%" x2="-50%" y2="150%">
                        <Stop offset="8.08%" stopColor={COLORS.tabBgGradient[0]} />
                        <Stop offset="100%" stopColor={COLORS.tabBgGradient[1]} />
                    </SvgLinearGradient>
                </Defs>
                <Path d={path} fill="url(#tabGrad)" />
            </Svg>
        </View>
    );
}

const getTabPressListener = ({ navigation, route }: any) => ({
    tabPress: () => {
        const state = navigation.getState();
        const tabRoute = state?.routes?.find((r: any) => r.key === route.key);
        if (tabRoute?.state && tabRoute.state.index !== undefined && tabRoute.state.index > 0) {
            navigation.popToTop();
        }
    },
});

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
                        bottom: 0,
                        height: 70 + insets.bottom,
                        paddingBottom: insets.bottom,
                        display: hideTabBar ? 'none' : 'flex',
                    },
                ],
                tabBarBackground: () => <CustomTabBarBackground />,
                headerShown: false,
            }}
        >
            {TAB_SCREENS.map((screen) => (
                <Tabs.Screen
                    key={screen.name}
                    name={screen.name}
                    options={{
                        title: screen.title,
                        tabBarButton: (props: BottomTabBarButtonProps) =>
                            screen.isCenter ? (
                                <CenterTabButton {...props} />
                            ) : (
                                <CustomTabButton icon={screen.icon!} title={screen.title} {...props} />
                            ),
                    }}
                    listeners={screen.name !== 'index' ? getTabPressListener : undefined}
                />
            ))}
        </Tabs>
    );
}

const styles = StyleSheet.create({
    tabBarBgWrapper: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -5 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 10,
    },
    tabBarStyle: {
        backgroundColor: 'transparent',
        borderTopWidth: 0,
        elevation: 0,
        shadowOpacity: 0,
        position: 'absolute',
        paddingHorizontal: 20,
        left: 0,
        right: 0,
    },
});
