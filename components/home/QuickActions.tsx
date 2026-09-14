import ComingSoonModal from '@/components/ComingSoonModal';
import AdvertIcon from '@/components/icons/Advert';
import ChatIcon from '@/components/icons/Chat';
import ExploreIcon from '@/components/icons/Explore';
import OpportunityIcon from '@/components/icons/Opportunity';
import StudyAIIcon from '@/components/icons/StudyAI';
import TaskEventIcon from '@/components/icons/TaskEvent';
import GradientText from '@/components/ui/GradientText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

const QUICK_ACTIONS = [
  { id: 'opportunity', title: 'Opportunity', icon: OpportunityIcon, route: '', comingSoon: true },
  { id: 'studyai', title: 'Study AI', icon: StudyAIIcon, route: '/(tabs)/studyai', comingSoon: true },
  { id: 'chat', title: 'Chat', icon: ChatIcon, route: '/(tabs)/space/chats', comingSoon: true },
  { id: 'advertize', title: 'Advertize', icon: AdvertIcon, route: '/(tabs)/(advert)/main', comingSoon: true },
  { id: 'task', title: 'Task', icon: TaskEventIcon, route: '/(tabs)/space/timetable', comingSoon: false },
  { id: 'event', title: 'Event', icon: TaskEventIcon, route: '/(tabs)/space/add-event', comingSoon: false },
  { id: 'explore', title: 'Explore', icon: ExploreIcon, route: '/(tabs)/community', comingSoon: true },
];

export default function QuickActions() {
  const [comingSoonVisible, setComingSoonVisible] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState('');

  const handlePress = (item: (typeof QUICK_ACTIONS)[0]) => {
    if (item.comingSoon || !item.route) {
      setSelectedFeature(item.title);
      setComingSoonVisible(true);
    } else {
      router.navigate(item.route as any);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {QUICK_ACTIONS.map((item, index) => (
          <View key={item.id} style={styles.itemWrapper}>
            <TouchableOpacity
              style={styles.item}
              activeOpacity={0.7}
              onPress={() => handlePress(item)}
            >
              <View style={styles.iconContainer}>
                <item.icon />
              </View>
              <GradientText
                text={item.title}
                fontSize={10}
                fontFamily={FONTS.opensan}
              />
            </TouchableOpacity>
            {index < QUICK_ACTIONS.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </ScrollView>

      <ComingSoonModal
        visible={comingSoonVisible}
        onClose={() => setComingSoonVisible(false)}
        title={selectedFeature}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    backgroundColor: COLORS.white,
    paddingVertical: 12,
  },
  scrollContent: {
    alignItems: 'center',
  },
  itemWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  item: {
    alignItems: 'center',
  },
  iconContainer: {
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 10,
    fontFamily: FONTS.opensan,
    fontWeight: '700',
    color: COLORS.primary,
  },
  activeLabel: {
    color: COLORS.blue,
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 8,
  },
});
