import ComingSoonModal from '@/components/ComingSoonModal';
import CourseMedia from '@/components/CourseMedia';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import VideoPlayerCard from '@/components/VideoPlayerCard';
import COLORS from '@/constants/colors';
import { COURSE_VIDEOS } from '@/constants/mockData';
import { useGetCourseById, useGetCourses, useUpdateLessonProgress } from '@/hooks/useCourses';
import { toast } from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

import { getSecureItem, saveSecureItem } from '@/hooks/function';
import { useVideoThumbnail } from '@/hooks/useVideoThumbnail';
import { documentDirectory, downloadAsync } from 'expo-file-system/legacy';

const TAB_BAR_HEIGHT = 90;

const RelatedTopicCard = ({ item }: { item: any }) => {
  const { thumbnailUri, thumbLoading } = useVideoThumbnail(item.videoUrl);

  const displayImage = thumbnailUri || item.thumbnailUrl;

  return (
    <TouchableOpacity
      style={styles.relatedCard}
      activeOpacity={0.8}
      onPress={() => {
        router.navigate({
          pathname: '/(tabs)/material/details/[id]',
          params: {
            id: item.id.toString(),
            courseId: item.courseId?.toString() || '',
            title: encodeURIComponent(item.title),
            videoUrl: encodeURIComponent(item.videoUrl),
            description: encodeURIComponent(item.description),
            pdfUrl: encodeURIComponent(item.pdfUrl),
            from: item.courseId ? '/(tabs)/course-outline' : '/(tabs)/material/student'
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
  const { id, courseId, videoUrl, title, description, pdfUrl, from } = useLocalSearchParams();
  const isFocused = useIsFocused();
  const { data: courses } = useGetCourses();
  const activeCourseId = (courseId as string) || (id as string) || '';
  const { data: currentCourse } = useGetCourseById(activeCourseId);
  const { mutateAsync: updateProgress } = useUpdateLessonProgress();
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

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

  const matchedCourse = (courses || []).find((c: any) => c.id?.toString() === id?.toString() || c.id?.toString() === courseId?.toString());
  const resolvedPdfUrl = pdfUrl
    ? decodeURIComponent(pdfUrl as string)
    : (currentCourse?.pdfUrl || matchedCourse?.pdfUrl || (currentCourse?.lessons?.find((l: any) => l.id === id)?.pdfUrl) || null);

  const localVideoUrl = videoUrl ? decodeURIComponent(videoUrl as string) : (matchedCourse?.previewVideoUrl || currentCourse?.previewVideoUrl || null);
  const localTitle = title ? decodeURIComponent(title as string) : (matchedCourse?.title || currentCourse?.title || 'Course Lesson');
  const localDescription = description ? decodeURIComponent(description as string) : (matchedCourse?.description || currentCourse?.description || 'Step into the exciting world of Science with us! Explore how innovation and curiosity shape the future.\n\n👉 What\'s Inside:\n• Quick tour of top science departments\n• Real-life lab moments & student experiences\n• Tips for thriving as a science major\n\nDownload Gressio App to stay updated on lecture notes, campus news, and events.');
  const localPdfUrl = resolvedPdfUrl;

  const [isComingSoonVisible, setIsComingSoonVisible] = useState(false);

  const handleStepPress = (stepLabel: string) => {
    console.log('step pressed:', stepLabel);
  };

  const handleAskQuestion = () => {
    setIsComingSoonVisible(true);
  };

  const handleCourseBack = useCallback(() => {
    if (from) {
      if (typeof from === 'string' && from.includes('course-outline')) {
        router.navigate({
          pathname: '/(tabs)/course-outline',
          params: { courseId: (courseId || id) as string, title: encodeURIComponent(localTitle) }
        } as any);
        return;
      }
      router.navigate(from as any);
      return;
    }
    if (courseId) {
      router.navigate({
        pathname: '/(tabs)/course-outline',
        params: { courseId: courseId as string, title: encodeURIComponent(localTitle) }
      } as any);
      return;
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/(tabs)/material/student');
    }
  }, [from, courseId, id, localTitle]);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (isDescriptionOpen) {
          setIsDescriptionOpen(false);
          return true;
        }
        handleCourseBack();
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [isDescriptionOpen, handleCourseBack])
  );

  const handleDownload = async () => {
    const targetUrl = resolvedPdfUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
    try {
      setIsDownloading(true);

      const extensionMatch = targetUrl.match(/\.([a-zA-Z0-9]+)(?:[\?#]|$)/);
      const extension = extensionMatch ? extensionMatch[1] : 'pdf';

      // Extract original uploaded file name from the URL if available
      let extractedFileName = '';
      try {
        const cleanUrl = targetUrl.split('?')[0].split('#')[0];
        const lastSegment = cleanUrl.substring(cleanUrl.lastIndexOf('/') + 1);
        if (lastSegment && !lastSegment.toLowerCase().includes('dummy') && lastSegment.includes('.')) {
          extractedFileName = decodeURIComponent(lastSegment);
        }
      } catch (e) {
        console.warn('Could not parse filename from URL:', e);
      }

      const displayTitle = extractedFileName || `${localTitle}.${extension}`;
      const safeFsName = `${(extractedFileName || localTitle).replace(/[^a-z0-9._-]/gi, '_').toLowerCase()}`;
      const fileName = safeFsName.endsWith(`.${extension}`) ? safeFsName : `${safeFsName}.${extension}`;
      const fileUri = `${documentDirectory}${fileName}`;

      const downloadResult = await downloadAsync(targetUrl, fileUri);

      if (downloadResult.status === 200) {
        const existingDownloads = (await getSecureItem<any[]>('downloaded_materials')) || [];

        const isAlreadyDownloaded = existingDownloads.some(item => item.id === id);
        if (!isAlreadyDownloaded) {
          const newDownload = {
            id: id,
            courseId: courseId || '',
            category: currentCourse?.category || matchedCourse?.category || 'Science',
            code: currentCourse?.courseCode || matchedCourse?.courseCode || 'DOC',
            title: displayTitle,
            extension: extension,
            uri: downloadResult.uri,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          };
          await saveSecureItem('downloaded_materials', [...existingDownloads, newDownload]);
        }

        toast({ title: 'Success', message: 'Material downloaded successfully. You can find it in the Downloads tab.', preset: 'done' });
      } else {
        toast({ title: 'Error', message: 'Failed to download the material.', preset: 'error' });
      }
    } catch (error) {
      console.error('Download error:', error);
      toast({ title: 'Error', message: 'An error occurred while downloading.', preset: 'error' });
    } finally {
      setIsDownloading(false);
    }
  };


  return (
    <ScreenWrapper bg={COLORS.milky}>
      {!isDescriptionOpen && (
        <AppHeader
          title="Course"
          isGradient
          left={
            <TouchableOpacity onPress={handleCourseBack} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Ionicons name="arrow-back" size={22} color={COLORS.white} />
            </TouchableOpacity>
          }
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
                      router.navigate({
                        pathname: '/(tabs)/material/details/[id]',
                        params: { id: item.id.toString(), videoUrl: encodeURIComponent(item.source), title: encodeURIComponent(item.title), from: '/(tabs)/material/student' }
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

              {/* Stepper row - Temporarily commented out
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
                <TouchableOpacity
                  style={styles.closeIconBtn}
                  onPress={() => setIsDescriptionOpen(false)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Ionicons name="close-circle" size={24} color={COLORS.textDark} />
                </TouchableOpacity>

                <AppText style={styles.modalText}>
                  {localDescription}
                </AppText>

                {!!resolvedPdfUrl && (
                  <TouchableOpacity
                    style={[styles.downloadBtn, { backgroundColor: '#ECE8FF', marginBottom: 10 }]}
                    onPress={() => {
                      router.push({
                        pathname: '/document-viewer' as any,
                        params: {
                          uri: encodeURIComponent(resolvedPdfUrl),
                          title: encodeURIComponent(localTitle),
                          extension: 'pdf',
                          from: `/(tabs)/material/details/${id}`,
                        },
                      });
                    }}
                  >
                    <AppText style={[styles.downloadBtnText, { color: COLORS.bluePurple || '#5B4DFF' }]}>
                      VIEW DOCUMENT
                    </AppText>
                  </TouchableOpacity>
                )}

                <TouchableOpacity style={styles.downloadBtn} onPress={handleDownload} disabled={isDownloading}>
                  {isDownloading ? (
                    <ActivityIndicator color={COLORS.white} size="small" />
                  ) : (
                    <AppText style={styles.downloadBtnText}>DOWNLOAD PDF</AppText>
                  )}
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
          <TouchableOpacity
            style={styles.bottomActionBtn}
            onPress={() => router.navigate({ pathname: '/(tabs)/answer-pq', params: { topic: localTitle } })}
          >
            <AppText style={styles.bottomActionBtnText}>ANSWER PQ</AppText>
          </TouchableOpacity>
        </View>
      )}

      <ComingSoonModal
        visible={isComingSoonVisible}
        onClose={() => setIsComingSoonVisible(false)}
        title="Ask Question"
      />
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
    backgroundColor: COLORS.blue,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  descriptionBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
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
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    position: 'relative',
  },
  modalHeaderRow: {
    display: 'none',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  closeIconBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
    padding: 4,
  },
  modalText: {
    fontSize: 12,
    color: COLORS.textDark,
    lineHeight: 18,
    marginBottom: 16,
    paddingRight: 28,
    textAlign: 'left',
    alignSelf: 'stretch',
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
