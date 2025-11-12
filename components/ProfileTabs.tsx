import { ProfileTabsProps } from '@/.expo/types/screen';
import COLORS from '@/constants/colors';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ProfileTabs: React.FC<ProfileTabsProps> = ({ activeTab, setActiveTab, tabs }) => (
  <View style={styles.tabs}>
    {tabs.map(tab => (
      <TouchableOpacity
        key={tab}
        style={[styles.tab, activeTab === tab && styles.activeTab]}
        onPress={() => setActiveTab(tab)}
      >
        <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row',  gap: 4, backgroundColor: COLORS.milky,  marginHorizontal: 16, marginVertical: 10, overflow: 'hidden' },
  tab: { flex: 1, alignItems: 'center',backgroundColor:'#BFC3FF', paddingVertical: 4 },
  activeTab: { backgroundColor: "#563CF9" },
  tabText: { color: "#312E3F", fontWeight: '600', fontSize: 15 },
  activeTabText: { color: "#FFFFFF" }
});


export default ProfileTabs;
