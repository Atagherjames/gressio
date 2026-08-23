// app/community/index.tsx
import CommunityList from '@/components/community/CommunityList';
import CommunityNavbar from '@/components/community/CommunityNavBar';
import CommunitySideMenu from '@/components/community/CommunitySideMenu';
import CreateCommunityFab from '@/components/community/CreateCommunityFab';
import ScreenWrapper from '@/components/ScreenWrapper';
import COLORS from '@/constants/colors';
import { useCommunities, useJoinCommunity } from '@/hooks/useCommunity';
import useSideMenu from '@/hooks/useSideMenu';
import { TopTab } from '@/types/screen';
import * as Burnt from 'burnt';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import Spinner from 'react-native-loading-spinner-overlay';

const TAB_BAR_HEIGHT = 90;

const Index = () => {
  const router = useRouter();
  const { tab } = useLocalSearchParams<{ tab?: string }>();
  const [activeTab, setActiveTab] = useState<TopTab>('community');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    if (tab === 'trends' || tab === 'community') {
      setActiveTab(tab as TopTab);
    }
  }, [tab]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 1000);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const { data: communities = [], isLoading: isCommunitiesLoading, error: communitiesError } = useCommunities(false, debouncedQuery);
  const { mutate: joinCommunity, isPending: isJoining } = useJoinCommunity();

  const isLoading = isCommunitiesLoading || isJoining;
  const isError = communitiesError;

  useEffect(() => {
    if (isError) {
      const err = communitiesError as any;
      const message = err?.response?.data?.message || err?.message || 'Failed to load communities data';
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
    }
  }, [isError]);

  const getListData = () => {
    const list = communities;
    return list.map((c: any) => ({
      id: c.id,
      name: c.name,
      members: c.memberCount,
      avatar: c.avatarUrl ? { uri: c.avatarUrl } : require('@/assets/images/Avatar.png'),
      coverImage: c.coverImage ? { uri: c.coverImage } : null,
      isJoined: c.isJoined,
    }));
  };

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

  const handleJoinCommunity = (id: string) => {
    joinCommunity(id, {
      onSuccess: () => {
        Burnt.toast({ title: 'Joined!', message: 'Successfully joined community.', preset: 'done' });
      },
      onError: (error: any) => {
        Burnt.toast({ title: 'Join Failed', message: error?.response?.data?.message || error?.message || 'Could not join community.', preset: 'error' });
      }
    });
  };

  const handleCreateCommunity = () => {
    if (activeTab === 'trends') {
      router.push('/community/create-trend');
    } else {
      router.push('/community/create');
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <Spinner visible={isLoading} color={COLORS.primary} />
      <CommunityNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenMenu={openMenu}
      />

      <CommunityList
        activeTab={activeTab}
        data={getListData()}
        tabBarHeight={TAB_BAR_HEIGHT}
        onOpenCommunity={handleOpenCommunity}
        onJoinCommunity={handleJoinCommunity}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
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
