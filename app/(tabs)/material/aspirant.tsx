import ScreenWrapper from '@/components/ScreenWrapper';
import StatsRow from '@/components/StatsRow';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import HeroGradient from '@/components/ui/HeroGradient';
import VideoPlayerCard from '@/components/VideoPlayerCard';
import COLORS from '@/constants/colors';
import { COURSE_VIDEOS } from '@/constants/mockData';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState, useCallback } from 'react';
import { FlatList, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Defs, Rect } from 'react-native-svg';

import DownloadIcon from "@/assets/images/icons/download-icon.svg";
import SpaceIcon from "@/assets/images/icons/myspace.svg";
import StudyAI from "@/assets/images/icons/study-ai.svg";
import StudyProgress from "@/assets/images/icons/study-progress.svg";

const TAB_BAR_HEIGHT = 120;

const AspirantDashboard = () => {
  /**
   * Only one video may play at a time.
   * null  = nothing playing
   * number = id of the active VideoPlayerCard
   */
  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);

  const router = useRouter();

  const handleActivate = useCallback((id: number) => {
    router.push({
      pathname: '/(tabs)/material/details/[id]',
      params: { id: String(id) },
    });
  }, [router]);

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="CHECK ADMISSION STATUS"
        isGradient
      />
      <ScrollView
        style={{ backgroundColor: COLORS.milky }}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Hero Banner Area */}
        <View style={styles.heroContainer}>
          <View style={StyleSheet.absoluteFill}>
            <Svg width="100%" height="100%" preserveAspectRatio="none">
              <Defs>
                <HeroGradient id="heroGradAspirant" />
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" fill="url(#heroGradAspirant)" />
            </Svg>
          </View>
          <View style={styles.heroContent}>
            <AppText style={styles.heroTitle}>Welcome to university</AppText>
            <AppText style={styles.heroTitle}>your journey start here</AppText>
            <AppText style={styles.heroSubtitle}>explore. learn. belong</AppText>
          </View>
        </View>

        {/* Stats Row */}
        <View style={{ marginTop: 20 }}>
          <StatsRow
            unfinishedPercent={59}
            finishedPercent={70}
            schoolRankPercent={56}
          />
        </View>

        {/* Action Row */}
        <View style={styles.actionRow}>
          {[
            { icon: <StudyProgress width={25} height={25} />, label: 'Study progress' },
            { icon: <SpaceIcon width={25} height={25} />, label: 'My Space' },
            { icon: <StudyAI width={30} height={22} />, label: 'Study AI' },
            { icon: <DownloadIcon width={21} height={21} />, label: 'Download' }
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.actionBox}>
              <View style={{ height: 30, justifyContent: 'center', alignItems: 'center' }}>
                {item.icon}
              </View>
              <AppText style={styles.actionText}>{item.label}</AppText>
            </TouchableOpacity>
          ))}
        </View>

        {/* Video Section */}
        <FlatList
          data={COURSE_VIDEOS}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 14 }}
          style={styles.videoScrollSection}
          renderItem={({ item }) => (
            <VideoPlayerCard
              item={item}
              isActive={activeVideoId === item.id}
              onActivate={() => handleActivate(item.id)}
            />
          )}
        />

        {/* Links List */}
        <View style={styles.linksContainer}>
          {[
            'Watch useful video',
            'Check admission requirements',
            'Follow jamb update',
            'Talk to current student'
          ].map((link, idx) => (
            <TouchableOpacity key={idx} style={styles.linkRow}>
              <AppText style={styles.linkText}>{link}</AppText>
              <Ionicons name="chevron-forward" size={16} color={COLORS.primary} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  heroContainer: {
    width: '100%',
    paddingTop: 80,
    paddingBottom: 40,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
  },
  heroContent: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  heroTitle: {
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold',
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#fff',
    fontStyle: 'italic',
    marginTop: 4,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    marginTop: 20,
  },
  actionBox: {
    backgroundColor: '#2A2566',
    width: '23%',
    aspectRatio: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  actionText: {
    color: '#fff',
    fontSize: 10,
    textAlign: 'center',
  },
  videoScrollSection: {
    marginTop: 24,
  },
  linksContainer: {
    marginHorizontal: 14,
    marginTop: 24,
    gap: 8,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#E6E9FC',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  linkText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  }
});

export default AspirantDashboard;
