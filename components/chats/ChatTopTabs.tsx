// components/chat/ChatTopTabs.tsx
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@/components/ui/AppText';

export type ChatTab = 'message' | 'calls' | 'contacts' | 'settings';

type Props = {
  activeTab: ChatTab;
  onChangeTab: (tab: ChatTab) => void;
};

const tabs: { key: ChatTab; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'message',  label: 'Message',  icon: 'chatbubble-ellipses-outline' },
  { key: 'calls',    label: 'Calls',    icon: 'call-outline' },
  { key: 'contacts', label: 'Contacts', icon: 'people-outline' },
  { key: 'settings', label: 'Settings', icon: 'settings-outline' },
];

const ChatTopTabs: React.FC<Props> = ({ activeTab, onChangeTab }) => {
  return (
    <View style={styles.container}>
      {tabs.map(t => {
        const active = t.key === activeTab;
        return (
          <TouchableOpacity
            key={t.key}
            style={styles.tab}
            onPress={() => onChangeTab(t.key)}
          >
            <Ionicons
              name={t.icon}
              size={20}
              color={active ? COLORS.primary : COLORS.grey}
              style={{ marginBottom: 4 }}
            />
            <AppText style={[styles.label, active && styles.labelActive]}>
              {t.label}
            </AppText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    justifyContent: 'space-between',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
  },
  label: {
    fontSize: 14, 
    color: COLORS.grey,
    fontFamily: FONTS.opensan,
  },
  labelActive: {
    color: "#24786D",
    fontWeight: '700',
  },
});

export default ChatTopTabs;
