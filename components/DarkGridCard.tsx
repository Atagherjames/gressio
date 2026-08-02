import FinishedCourse from "@/assets/images/icons/finished-course.svg";
import UnfinishedCourse from "@/assets/images/icons/unfinished-course.svg";
import StudyProgress from "@/assets/images/icons/study-progress.svg";
import CourseOutline from "@/assets/images/icons/course-outline.svg";
import AnswerPQ from "@/assets/images/icons/answer-pq.svg";
import StudyAI from "@/assets/images/icons/study-ai.svg";
import ChatSolid from "@/assets/images/icons/chat-solid.svg";
import DownloadIcon from "@/assets/images/icons/download-icon.svg";
import COLORS from "@/constants/colors";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import AppText from '@/components/ui/AppText';

const gridCards = [
  { label: 'Finished Course', icon: <FinishedCourse width={25} height={25} />, route: '/space/finished' },
  { label: 'Unfinished Course', icon: <UnfinishedCourse width={25} height={25} />, route: '/space/unfinished' },
  { label: 'Study Progress', icon: <StudyProgress width={25} height={25} />, route: '/space/progress' },
  { label: 'Course Outline', icon: <CourseOutline width={20} height={25} />, route: '/space/outline' },
  { label: 'Answer PQ', icon: <AnswerPQ width={30} height={18} />, route: '/space/answer-pq' },
  { label: 'Study AI', icon: <StudyAI width={30} height={22} />, route: '/space/studyai' },
  { label: 'Chat', icon: <ChatSolid width={25} height={25} />, route: '/(tabs)/space/chats' },
  { label: 'Download', icon: <DownloadIcon width={21} height={21} />, route: '/space/downloads' },
];

const DarkCardGrid = () => (
  <View style={styles.gridSection}>
    {gridCards.map((item, idx) => (
      <TouchableOpacity
        key={item.label}
        style={styles.gridCard}
        activeOpacity={0.8}
        onPress={() => {
          if (item.route) router.push(item.route as any);
        }}
      >
        {item.icon}
        <AppText style={styles.gridLabel}>{item.label}</AppText>
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  gridSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 10,
    paddingHorizontal: 24, 
  },
  gridCard: {
    width: '23%', 
    height: 75,
    backgroundColor: '#1E2235', // Match the dark color in the screenshot
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    paddingVertical: 12, 
    elevation: 2,
  },
  gridLabel: {
    color: COLORS.white,
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 9, 
    marginTop: 6,
  },
});

export default DarkCardGrid;
