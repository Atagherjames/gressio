// components/downloads/DownloadsTabs.tsx
import { DownloadsTab } from '@/types/screen';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';

type Props = {
  activeTab: DownloadsTab;
  onChangeTab: (tab: DownloadsTab) => void;
};

const DownloadsTabs: React.FC<Props> = ({ activeTab, onChangeTab }) => {
  const tabs: DownloadsTab[] = ['PDFs', 'Images', 'Videos'];

  return (
    <View style={styles.tabsRow}>
      {tabs.map(tab => {
        const selected = activeTab === tab;
        return (
          <TouchableOpacity
            key={tab}
            onPress={() => onChangeTab(tab)}
            style={[styles.tabItem, selected && styles.tabItemActive]}
          >
            <AppText style={[styles.tabText, selected && styles.tabTextActive]}>
              {tab}
            </AppText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabsRow: {
    flexDirection: 'row',
    marginTop: 20,
    backgroundColor: '#BFC3FF',
    justifyContent: 'flex-start',
    paddingHorizontal: 10, 
  },
  tabItem: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
    alignItems: 'center',
    marginRight: 8,
  },
  tabItemActive: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 13,
    color: '#000000',
    fontWeight: '600',
    fontFamily: FONTS.opensan,
  },
  tabTextActive: {
    color: COLORS.white,
  },
});

export default DownloadsTabs;
