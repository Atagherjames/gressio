import ComingSoonModal from "@/components/ComingSoonModal";
import AddCourseIcon from "@/assets/images/icons/add-course.svg";
import AnswerPQ from "@/assets/images/icons/answer-pq.svg";
import BookIcon from "@/assets/images/icons/book.svg";
import ChatSolid from "@/assets/images/icons/chat-solid.svg";
import CourseOutline from "@/assets/images/icons/course-outline.svg";
import DownloadIcon from "@/assets/images/icons/download-icon.svg";
import StudyAI from "@/assets/images/icons/study-ai.svg";
import StudyProgress from "@/assets/images/icons/study-progress.svg";
import AppText from '@/components/ui/AppText';
import COLORS from "@/constants/colors";
import { router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

const gridCards = [
  { label: 'Courses', icon: <BookIcon width={25} height={25} color="#fff" />, route: '/(tabs)/courses', comingSoon: false },
  { label: 'Chat', icon: <ChatSolid width={25} height={25} />, route: '/(tabs)/space/chats', comingSoon: true },
  { label: 'Study AI', icon: <StudyAI width={30} height={22} />, route: '/(tabs)/studyai', comingSoon: true },
  { label: 'Answer PQ', icon: <AnswerPQ width={30} height={18} />, route: '/(tabs)/answer-pq', comingSoon: false },
  { label: 'Add a Course', icon: <AddCourseIcon width={25} height={25} color="#fff" />, route: '/(tabs)/add-course', comingSoon: false },
  { label: 'Download', icon: <DownloadIcon width={21} height={21} />, route: '/(tabs)/downloads', comingSoon: false },
];

const DarkCardGrid = () => {
  const [comingSoonVisible, setComingSoonVisible] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState('');

  const handlePress = (item: (typeof gridCards)[0]) => {
    if (item.comingSoon || !item.route) {
      setSelectedFeature(item.label);
      setComingSoonVisible(true);
    } else {
      router.navigate(item.route as any);
    }
  };

  return (
    <View style={styles.gridSection}>
      {gridCards.map((item) => (
        <TouchableOpacity
          key={item.label}
          style={styles.gridCard}
          activeOpacity={0.8}
          onPress={() => handlePress(item)}
        >
          {item.icon}
          <AppText style={styles.gridLabel}>{item.label}</AppText>
        </TouchableOpacity>
      ))}

      <ComingSoonModal
        visible={comingSoonVisible}
        onClose={() => setComingSoonVisible(false)}
        title={selectedFeature}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  gridSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 18,
    marginBottom: 10,
    paddingHorizontal: 24,
  },
  gridCard: {
    width: '22%',
    minHeight: 70,
    backgroundColor: COLORS.studentCardBg,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    paddingTop: 9,
    paddingRight: 10,
    paddingBottom: 5,
    paddingLeft: 10,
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
