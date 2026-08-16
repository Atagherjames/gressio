import AdvertIcon from '@/components/icons/Advert';
// import ChatIcon from '@/components/icons/Chat';
// import ExploreIcon from '@/components/icons/Explore';
// import OpportunityIcon from '@/components/icons/Opportunity';
import StudyAIIcon from '@/components/icons/StudyAI';
import TaskEventIcon from '@/components/icons/TaskEvent';
import GradientText from '@/components/ui/GradientText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

const QUICK_ACTIONS = [
  // { id: 'opportunity', title: 'Opportunity', icon: OpportunityIcon, route: '' },
  { id: 'studyai', title: 'Study AI', icon: StudyAIIcon, route: '/(tabs)/studyai' },
  // { id: 'chat', title: 'Chat', icon: ChatIcon, route: '/(tabs)/space/chats' },
  { id: 'advertize', title: 'Advertize', icon: AdvertIcon, route: '/(tabs)/(advert)/main' },
  { id: 'task', title: 'Task', icon: TaskEventIcon, route: '/(tabs)/space/timetable' },
  { id: 'event', title: 'Event', icon: TaskEventIcon, route: '/(tabs)/space/add-event' },
  // { id: 'explore', title: 'Explore', icon: ExploreIcon, route: '/(tabs)/community' },
];

export default function QuickActions() {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {QUICK_ACTIONS.map((item, index) => (
          <View key={item.id} style={styles.itemWrapper}>
            <TouchableOpacity style={styles.item} activeOpacity={0.7} onPress={() => item.route && router.push(item.route as any)}>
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
