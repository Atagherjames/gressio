// app/community/index.tsx
import { TopTab } from '@/.expo/types/screen';
import CommunityList from '@/components/community/CommunityList';
import CommunityNavbar from '@/components/community/CommunityNavBar';
import CommunitySideMenu from '@/components/community/CommunitySideMenu';
import CreateCommunityFab from '@/components/community/CreateCommunityFab';
import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { mockCommunities } from '@/constants/data';
import useSideMenu from '@/hooks/useSideMenu';
import React, { useState } from 'react';

const TAB_BAR_HEIGHT = 90;

const Index = () => {
  const [activeTab, setActiveTab] = useState<TopTab>('community');
  const unreadCount = 3;

  const {
    isMenuOpen,
    menuAnim,

    openMenu,
    closeMenu,
    handleMenuItemPress,
  } = useSideMenu();

  const handleOpenCommunity = (id: string) => {
    // router.push(`/community/${id}`);
  };

  const handleCreateCommunity = () => {
    // router.push('/community/create');
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <CommunityNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        unreadCount={unreadCount}
        onOpenMenu={openMenu}
      />

      <CommunityList
        activeTab={activeTab}
        data={mockCommunities}
        tabBarHeight={TAB_BAR_HEIGHT}
        onOpenCommunity={handleOpenCommunity}
      />

      <CreateCommunityFab
        visible={activeTab === 'community' || activeTab === 'trends'}
        tabBarHeight={TAB_BAR_HEIGHT}
        onPress={handleCreateCommunity}
      />

      <CommunitySideMenu
        isOpen={isMenuOpen}
        menuAnim={menuAnim}
        onClose={closeMenu}
        onNavigate={handleMenuItemPress}
      />
    </ScreenWrapper>
  );
};

export default Index;
