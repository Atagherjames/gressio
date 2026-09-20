import CenterTabButton from '@/components/CenterTabButton';
import CustomTabButton from '@/components/CustomTabButton';
import StudyReminderModal from '@/components/StudyReminderModal';
import SharedGradient from '@/components/ui/SharedGradient';
import COLORS from '@/constants/colors';
import { PAGES_TO_HIDE_TAB_BAR, SHARED_SCREENS, TAB_SCREENS } from '@/constants/screens';
import { useAuth } from '@/hooks/ctx';
import { useStudyReminder } from '@/hooks/useStudyReminder';
import { useTabStore } from '@/store/tabStore';
import type { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { Redirect, Tabs, router, useSegments } from 'expo-router';
import React from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, Path } from 'react-native-svg';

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
                    <SharedGradient id="tabGrad" />
                </Defs>
                <Path d={path} fill="url(#tabGrad)" />
            </Svg>
        </View>
    );
}

const getTabPressListener = ({ navigation, route }: any) => ({
    tabPress: (e: any) => {
        const state = navigation.getState();
        const tabRoute = state?.routes?.find((r: any) => r.key === route.key);
        if (tabRoute?.state && tabRoute.state.index !== undefined && tabRoute.state.index > 0) {
            e.preventDefault();
            router.navigate(`/(tabs)/${route.name}` as any);
        }
    },
});

export default function TabLayout() {
    const insets = useSafeAreaInsets();
    const segments = useSegments();
    const hideTabBar = segments.some(segment => PAGES_TO_HIDE_TAB_BAR.includes(segment as string));
    const { setActiveTab } = useTabStore();
    const { isLoggedIn } = useAuth();
    const {
        showReminder,
        minutesAway,
        resumeStudy,
        snooze,
        dismiss,
    } = useStudyReminder();

    if (!isLoggedIn) {
        return <Redirect href="/login" />;
    }

    return (
        <>
            <Tabs
                backBehavior="initialRoute"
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
                                    <CenterTabButton tabName={screen.name} {...props} />
                                ) : (
                                    <CustomTabButton icon={screen.icon!} title={screen.title} tabName={screen.name} {...props} />
                                ),
                        }}
                        listeners={({ navigation, route }) => ({
                            ...(screen.name !== 'index' ? getTabPressListener({ navigation, route }) : {}),
                            focus: () => setActiveTab(screen.name),
                        })}
                    />
                ))}

                {SHARED_SCREENS.map((name) => {
                    const shouldHide = PAGES_TO_HIDE_TAB_BAR.some(p => name.includes(p));
                    return (
                        <Tabs.Screen
                            key={name}
                            name={name}
                            options={{
                                href: null,
                                headerShown: false,
                                ...(shouldHide ? { tabBarStyle: { display: 'none' } } : {})
                            }}
                        />
                    );
                })}
            </Tabs>

            <StudyReminderModal
                visible={showReminder}
                onClose={dismiss}
                onResumeStudy={resumeStudy}
                onSnooze={snooze}
                minutesAway={minutesAway}
            />
        </>
    );
}

const styles = StyleSheet.create({
    tabBarBgWrapper: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: -1 },
        shadowOpacity: 0.5,
        shadowRadius: 4,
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
