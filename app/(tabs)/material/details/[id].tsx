import CourseMedia from '@/components/CourseMedia';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import VideoPlayerCard from '@/components/VideoPlayerCard';
import COLORS from '@/constants/colors';
import { COURSE_VIDEOS } from '@/constants/mockData';
import { useGetCourses, useGetCourseById, useUpdateLessonProgress } from '@/hooks/useCourses';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

import { useVideoThumbnail } from '@/hooks/useVideoThumbnail';
import { ActivityIndicator } from 'react-native';

const TAB_BAR_HEIGHT = 90;

const RelatedTopicCard = ({ item }: { item: any }) => {
  const { thumbnailUri, thumbLoading } = useVideoThumbnail(item.videoUrl);

  const displayImage = thumbnailUri || item.thumbnailUrl;

  return (
    <TouchableOpacity 
      style={styles.relatedCard}
      activeOpacity={0.8}
      onPress={() => {
        router.push({
          pathname: '/(tabs)/material/details/[id]',
          params: { 
            id: item.id.toString(), 
            courseId: item.courseId?.toString() || '',
            title: encodeURIComponent(item.title),
            videoUrl: encodeURIComponent(item.videoUrl),
            description: encodeURIComponent(item.description),
            pdfUrl: encodeURIComponent(item.pdfUrl)
          }
        });
      }}
    >
      {displayImage ? (
        <Image 
          source={{ uri: displayImage }} 
          style={styles.relatedImagePlaceholder} 
          resizeMode="cover" 
        />
      ) : (
        <View style={[styles.relatedImagePlaceholder, { alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.greyLightest }]}>
          {thumbLoading ? (
             <ActivityIndicator color={COLORS.primary} size="small" />
          ) : (
             <Ionicons name="film-outline" size={24} color={COLORS.grey} />
          )}
        </View>
      )}
      <View style={styles.relatedCardInfo}>
        <AppText style={styles.relatedCardTitle}>{item.title}</AppText>
        {!!item.subtitle && <AppText style={styles.relatedCardSub}>{item.subtitle}</AppText>}
        {!!item.time && (
          <View style={styles.pillContainer}>
            <AppText style={styles.pillText}>{item.time}</AppText>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const Index = () => {
  const { id, courseId, videoUrl, title, description, pdfUrl } = useLocalSearchParams();
  const isFocused = useIsFocused();
  const { data: courses } = useGetCourses();
  const { data: currentCourse } = useGetCourseById((courseId as string) || '');
  const { mutateAsync: updateProgress } = useUpdateLessonProgress();
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);

  // Dynamically compute related topics (excluding current course)
  const relatedTopics = (courses || [])
    .filter((c: any) => c.id?.toString() !== id?.toString())
    .slice(0, 2)
    .map((c: any) => ({
      id: c.id,
      title: c.title || 'Untitled Course',
      subtitle: c.description ? c.description.substring(0, 44) + '...' : '',
      time: c.duration || null,
      videoUrl: c.previewVideoUrl || c.videoUrl || '',
      description: c.description || '',
      pdfUrl: c.pdfUrl || '',
      thumbnailUrl: c.thumbnailUrl || ''
    }));

  const courseLessons = currentCourse?.lessons?.filter((l: any) => l.id !== id).map((l: any) => ({
    id: l.id,
    courseId: currentCourse.id,
    title: l.title || 'Untitled Lesson',
    subtitle: l.description ? l.description.substring(0, 44) + '...' : '',
    time: `${l.durationMinutes} mins`,
    videoUrl: l.videoUrl || '',
    description: l.description || '',
    pdfUrl: l.pdfUrl || '',
    thumbnailUrl: currentCourse.thumbnailUrl || ''
  })) || [];

  const displayList = courseId ? courseLessons : relatedTopics;
  const listTitle = courseId ? 'Other Lessons' : 'Related Topics';

  // To play the video cards in the horizontal list
  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);

  const localVideoUrl = videoUrl ? decodeURIComponent(videoUrl as string) : null;
  const localTitle = title ? decodeURIComponent(title as string) : 'Course Lesson';
  const localDescription = description ? decodeURIComponent(description as string) : 'No description provided for this lesson.';
  const localPdfUrl = pdfUrl ? decodeURIComponent(pdfUrl as string) : null;

  const handleStepPress = (stepLabel: string) => {
    console.log('step pressed:', stepLabel);
  };

  const handleAskQuestion = () => {
    router.push({
      pathname: '/(tabs)/material/ask/[id]',
      params: { id: id as string, courseId: id as string, title: localTitle },
    });
  };


  return (
    <ScreenWrapper bg={COLORS.milky}>

      {/* Header - Only visible when description is closed */}
      {!isDescriptionOpen && (
        <AppHeader
          title="Course"
          isGradient
        />
      )}

      <View style={{ flex: 1, paddingTop: !isDescriptionOpen ? 44 : 0 }}>

        {/* Main scroll area */}
        <ScrollView
          style={{ backgroundColor: COLORS.milky, flex: 1 }}
          contentContainerStyle={{
            paddingBottom: isDescriptionOpen ? TAB_BAR_HEIGHT + 100 : TAB_BAR_HEIGHT,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Video Area */}
          <View style={styles.heroContainer}>
            {localVideoUrl && isFocused ? (
              <CourseMedia
                fullWidth={true}
                videoUrl={localVideoUrl}
                onVideoEnd={() => {
                  if (courseId) {
                    updateProgress({ lessonId: id as string, payload: { isCompleted: true } });
                  }
                }}
              />
            ) : (
              <View style={{ width: '100%', height: 280, backgroundColor: COLORS.pureBlack }} />
            )}
          </View>

          {!isDescriptionOpen ? (
            /* --- SCREENSHOT 1: DEFAULT COURSE VIEW --- */
            <View style={styles.defaultViewContainer}>
              <View style={{ paddingHorizontal: 16, marginTop: 12 }}>
                <AppText style={styles.mainCourseTitle}>
                  {localTitle}
                </AppText>

                <TouchableOpacity
                  style={styles.descriptionBtn}
                  onPress={() => setIsDescriptionOpen(true)}
                >
                  <AppText style={styles.descriptionBtnText}>DESCRIPTION</AppText>
                </TouchableOpacity>
              </View>

              {/* Related Topics / Other Lessons */}
              {displayList.length > 0 && (
                <>
                  <View style={styles.relatedHeaderRow}>
                    <AppText style={styles.relatedTitle}>{listTitle}</AppText>
                  </View>

                  <View style={styles.relatedList}>
                    {displayList.map((item: any) => (
                      <RelatedTopicCard key={item.id} item={item} />
                    ))}
                  </View>
                </>
              )}

              {/* Horizontal Video Cards */}
              <FlatList
                data={COURSE_VIDEOS}
                keyExtractor={(item) => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 14, marginTop: 16 }}
                renderItem={({ item }) => (
                  <VideoPlayerCard
                    item={item}
                    isActive={false}
                    onActivate={() => {
                      router.push({
                        pathname: '/(tabs)/material/details/[id]',
                        params: { id: item.id.toString(), videoUrl: encodeURIComponent(item.source), title: encodeURIComponent(item.title) }
                      });
                    }}
                  />
                )}
              />
            </View>
          ) : (
            /* --- SCREENSHOT 2: DESCRIPTION MODAL VIEW --- */
            <View style={styles.modalViewContainer}>
              {/* Thin title bar */}
              <View style={styles.titleBar}>
                <AppText style={styles.titleBarText}>Title:   {localTitle}</AppText>
              </View>

              {/* Stepper row - Temporarily commented out to reduce complexity
              <View style={{ backgroundColor: COLORS.white, paddingVertical: 10 }}>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.stepperScrollContent}
                >
                  {['INTRO', 'Step 1', 'Step 2', 'Step 3', 'Step 4'].map((stepLabel, index) => {
                    const isActive = index === 0;
                    const isLast = index === 4;

                    return (
                      <View key={stepLabel} style={styles.stepItem}>
                        <View style={styles.stepRow}>
                          <TouchableOpacity 
                            activeOpacity={0.8}
                            onPress={() => handleStepPress(stepLabel)}
                            style={[
                              styles.stepBubble,
                              isActive ? styles.stepBubbleActive : styles.stepBubbleInactive,
                            ]}
                          >
                            <AppText
                              style={[
                                styles.stepLabel,
                                isActive ? styles.stepLabelActive : styles.stepLabelInactive,
                              ]}
                            >
                              {stepLabel}
                            </AppText>
                          </TouchableOpacity>

                          {!isLast && <View style={styles.stepConnector} />}
                        </View>
                        <AppText style={[styles.stepTime, isLast && { marginLeft: 0 }]}>00:00-02:15</AppText>
                      </View>
                    );
                  })}
                </ScrollView>
              </View>
              */}

              {/* Description Modal Card */}
              <View style={styles.descModalCard}>
                <View style={styles.modalHeaderRow}>
                  <AppText style={styles.modalTitle}>THE WORLD OF SCIENCE</AppText>
                  <TouchableOpacity
                    style={styles.closeIconBtn}
                    onPress={() => setIsDescriptionOpen(false)}
                  >
                    <Ionicons name="close-circle" size={24} color={COLORS.primary} />
                  </TouchableOpacity>
                </View>

                <AppText style={styles.modalText}>
                  {localDescription}
                </AppText>

                {localPdfUrl && (
                  <TouchableOpacity style={styles.downloadBtn}>
                    <AppText style={styles.downloadBtnText}>DOWNLOAD MATERIAL</AppText>
                  </TouchableOpacity>
                )}
              </View>

            </View>
          )}
        </ScrollView>
      </View>

      {/* Absolute Bottom Action Buttons (outside ScrollView) */}
      {isDescriptionOpen && (
        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.bottomActionBtn} onPress={handleAskQuestion}>
            <AppText style={styles.bottomActionBtnText}>ASK QUESTION</AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.bottomActionBtn}
            onPress={() => router.push({ pathname: '/(tabs)/answer-pq', params: { topic: localTitle } })}
          >
            <AppText style={styles.bottomActionBtnText}>ANSWER PQ</AppText>
          </TouchableOpacity>
        </View>
      )}
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  heroContainer: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: COLORS.pureBlack,
  },
  titleBar: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: COLORS.backgroundLight,
  },
  titleBarText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  defaultViewContainer: {
    flex: 1,
  },
  mainCourseTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textDark,
    lineHeight: 22,
    marginBottom: 8,
  },
  descriptionBtn: {
    width: 309,
    height: 20,
    borderRadius: 8,
    backgroundColor: COLORS.blue,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    opacity: 1,
    marginTop: 10,
    paddingHorizontal: 10,
  },
  descriptionBtnText: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: 14,
  },
  relatedHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  relatedTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  seeAllBtn: {
    backgroundColor: COLORS.redAccent,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  seeAllText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 12,
  },
  relatedList: {
    paddingHorizontal: 16,
    gap: 12,
  },
  relatedCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
    shadowColor: COLORS.pureBlack,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  relatedImagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: COLORS.greyLightest,
    marginRight: 12,
  },
  relatedCardInfo: {
    flex: 1,
  },
  relatedCardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.primary,
  },
  relatedCardSub: {
    fontSize: 11,
    color: COLORS.textMediumDark,
    marginTop: 2,
  },
  pillContainer: {
    backgroundColor: COLORS.redLightest,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 6,
  },
  pillText: {
    color: COLORS.orangeAccent,
    fontSize: 10,
    fontWeight: '600',
  },
  modalViewContainer: {
    flex: 1,
  },
  stepperScrollContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  stepItem: {
    alignItems: 'center',
    flexDirection: 'column',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepBubble: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 2,
  },
  stepBubbleActive: {
    backgroundColor: COLORS.bluePurple,
    borderColor: COLORS.bluePurple,
  },
  stepBubbleInactive: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.bluePurple,
  },
  stepLabel: {
    fontSize: 12,
    fontWeight: '800',
  },
  stepLabelActive: {
    color: COLORS.white,
  },
  stepLabelInactive: {
    color: COLORS.bluePurple,
  },
  stepConnector: {
    height: 2,
    backgroundColor: COLORS.primary,
    width: 30,
  },
  stepTime: {
    marginTop: 4,
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: -34,
  },
  descModalCard: {
    backgroundColor: COLORS.blueLighterOverlay,
    marginHorizontal: 25,
    marginTop: 20,
    borderRadius: 8,
    padding: 10,
    gap: 15,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  closeIconBtn: {
    padding: 4,
  },
  modalText: {
    fontSize: 12,
    color: COLORS.textMedium,
    lineHeight: 18,
    marginBottom: 16,
  },
  downloadBtn: {
    backgroundColor: COLORS.bluePurple,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  downloadBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 13,
  },
  bottomActions: {
    position: 'absolute',
    bottom: TAB_BAR_HEIGHT + 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'transparent',
    gap: 12,
  },
  bottomActionBtn: {
    flex: 1,
    backgroundColor: COLORS.bluePurple,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  bottomActionBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 12,
  },
});

export default Index;
