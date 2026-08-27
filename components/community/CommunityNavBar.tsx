// components/community/CommunityNavbar.tsx
import HamburgerIcon from '@/assets/images/icons/hamburger.svg';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';


import { useUnreadMessagesCount } from '@/hooks/useMessages';
import { TopTab } from '@/types/screen';

type Props = {
  activeTab?: TopTab;
  setActiveTab?: (tab: TopTab) => void;
  onOpenMenu?: () => void;
  isNested?: boolean;
  title?: string;
};

const CommunityNavbar: React.FC<Props> = ({
  activeTab,
  setActiveTab,
  onOpenMenu,
  isNested,
  title,
}) => {
  const router = useRouter();
  const { data: unreadCount = 0 } = useUnreadMessagesCount();
  return (
    <View style={styles.navbar}>
      <TouchableOpacity
        style={styles.navIconButton}
        onPress={isNested ? () => router.back() : onOpenMenu}
        activeOpacity={0.7}
      >
        {isNested ? (
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        ) : (
          <HamburgerIcon />
        )}
      </TouchableOpacity>

      <View style={styles.navTabsRow}>
        {isNested ? (
          <AppText style={styles.nestedTitle}>{title}</AppText>
        ) : (
          (['trends', 'community'] as TopTab[]).map(tab => {
            const isActive = activeTab === tab;
            const label = tab.toUpperCase();
            return (
              <React.Fragment key={tab}>
                <TouchableOpacity
                  style={[styles.navTabBase, isActive && styles.navTabActive]}
                  onPress={() => setActiveTab?.(tab)}
                >
                  <AppText
                    style={isActive ? styles.navTabTextActive : styles.navTabTextInactive}
                  >
                    {label}
                  </AppText>
                </TouchableOpacity>
                {tab !== 'community' && <View style={styles.navDivider} />}
              </React.Fragment>
            );
          })
        )}
      </View>

      <View style={styles.rightIconsRow}>
        {/* <View>
          <TouchableOpacity style={styles.navIconButton} activeOpacity={0.7}>
            <Ionicons name="mail" size={18} color="#FFFFFF" />
          </TouchableOpacity>
          {unreadCount > 0 && (
            <View style={styles.badge}>
              <AppText style={styles.badgeText}>
                {unreadCount > 9 ? '9+' : unreadCount}
              </AppText>
            </View>
          )}
        </View> */}

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  navbar: {
    height: 52,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  navIconButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navTabsRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    columnGap: 8,
  },
  navTabBase: {
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  navTabActive: {
    backgroundColor: '#F9FAFB',
    borderRadius: 4,
  },
  navTabTextInactive: {
    fontSize: 10,
    color: '#E5E7EB',
    fontWeight: '600',
    fontFamily: FONTS.opensan,
  },
  navTabTextActive: {
    fontSize: 10,
    color: '#111827',
    fontWeight: '700',
    fontFamily: FONTS.opensan,
  },
  navDivider: {
    width: 1,
    height: 12,
    backgroundColor: '#4B5563',
  },
  rightIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    minWidth: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  badgeText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: '700',
    fontFamily: FONTS.opensan,
  },
  nestedTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontFamily: FONTS.opensan,
    fontWeight: 'bold',
  },
});

export default CommunityNavbar;
