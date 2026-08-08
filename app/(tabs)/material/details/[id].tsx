import CourseMedia from '@/components/CourseMedia';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import VideoPlayerCard from '@/components/VideoPlayerCard';
import COLORS from '@/constants/colors';
import { COURSE_VIDEOS } from '@/constants/mockData';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

const TAB_BAR_HEIGHT = 90;

const MOCK_RELATED = [
  { id: 1, title: 'World of science', subtitle: 'Step into the exciting world of Science wi...', time: 'Finish course in 2 hours' },
  { id: 2, title: 'Full Math Lecture', subtitle: 'Step into the exciting world of Science wi...', time: 'Finish course in 6 hours' },
];

const Index = () => {
  const { id } = useLocalSearchParams();
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);

  // To play the video cards in the horizontal list
  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);

  const localMockVideo = COURSE_VIDEOS.find(v => v.id.toString() === id);

  const handleStepPress = (stepLabel: string) => {
    console.log('step pressed:', stepLabel);
  };

  const handleAskQuestion = () => {
    if (!localMockVideo) return;
    router.push({
      pathname: '/(tabs)/material/ask/[id]',
      params: { id: localMockVideo.id, courseId: localMockVideo.id, title: localMockVideo.title },
    });
  };

  const handleAnswerQuestions = () => {
    if (!localMockVideo) return;
    router.push({
      pathname: '/(tabs)/material/questions/[id]',
      params: { id: localMockVideo.id, courseId: localMockVideo.id, title: localMockVideo.title },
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
            {localMockVideo ? (
              <CourseMedia
                fullWidth={true}
                videoUrl={localMockVideo.source}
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
                  {localMockVideo?.title || 'Discover the World of Science at Gressio Campus'}
                </AppText>

                <TouchableOpacity
                  style={styles.descriptionBtn}
                  onPress={() => setIsDescriptionOpen(true)}
                >
                  <AppText style={styles.descriptionBtnText}>DESCRIPTION</AppText>
                </TouchableOpacity>
              </View>

              {/* Related Topics */}
              <View style={styles.relatedHeaderRow}>
                <AppText style={styles.relatedTitle}>Related Topics</AppText>
                <TouchableOpacity style={styles.seeAllBtn}>
                  <AppText style={styles.seeAllText}>See all</AppText>
                </TouchableOpacity>
              </View>

              <View style={styles.relatedList}>
                {MOCK_RELATED.map(item => (
                  <View key={item.id} style={styles.relatedCard}>
                    <View style={styles.relatedImagePlaceholder} />
                    <View style={styles.relatedCardInfo}>
                      <AppText style={styles.relatedCardTitle}>{item.title}</AppText>
                      <AppText style={styles.relatedCardSub}>{item.subtitle}</AppText>
                      <View style={styles.pillContainer}>
                        <AppText style={styles.pillText}>{item.time}</AppText>
                      </View>
                    </View>
                  </View>
                ))}
              </View>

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
                        params: { id: item.id.toString() }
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
                <AppText style={styles.titleBarText}>Title:   {localMockVideo?.title || 'Discover the World of Science at Gressio Campus'}</AppText>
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
                  Step into the exciting world of Science with us!{'\n'}
                  From Biology to Computer Science, explore how innovation and curiosity shape the future.{'\n'}
                  👉 What's Inside:{'\n'}
                  • Quick tour of top science departments{'\n'}
                  • Real-life lab moments & student experiences{'\n'}
                  • Tips for thriving as a science major{'\n'}
                  🎓 Whether you're a first-year student or planning your next big project, this video gives you a front-row seat to the discoveries happening every day.{'\n\n'}
                  💡 Download Gressio App to stay updated on lecture notes, campus news, and events: [insert link]{'\n'}
                  #ScienceLife #CampusVibes #GressioApp #StudentLife
                </AppText>

                <TouchableOpacity style={styles.downloadBtn}>
                  <AppText style={styles.downloadBtnText}>DOWNLOAD PDF</AppText>
                </TouchableOpacity>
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
          <TouchableOpacity style={styles.bottomActionBtn} onPress={handleAnswerQuestions}>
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
