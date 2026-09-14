import { addLessonRequest, createCourseRequest } from '@/api/routes/courses';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import Avatar from '@/components/ui/Avatar';
import CustomInput from '@/components/ui/CustomInput';
import UploadFileModal from '@/components/ui/UploadFileModal';
import ComingSoonModal from '@/components/ComingSoonModal';
import COLORS from '@/constants/colors';
import { useAuthStore } from '@/store/auth';
import { useTabStore } from '@/store/tabStore';
import * as Burnt from '@/utils/toast';
import { getYoutubeThumbnail } from '@/utils/youtube';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, BackHandler, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useQueryClient } from '@tanstack/react-query';
const Index = () => {
  const { user } = useAuthStore();
  const [agreed, setAgreed] = useState(false);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { activeTab } = useTabStore();
  const { courseId } = useLocalSearchParams();
  const [comingSoonVisible, setComingSoonVisible] = useState(false);
  const isAddingTopicToCourse = !!courseId;

  // Form State
  const [courseCode, setCourseCode] = useState('');
  const [level, setLevel] = useState('');
  const [creditUnit, setCreditUnit] = useState('');
  const [courseTitle, setCourseTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [description, setDescription] = useState('');

  // File Upload State
  const [lectureFileUrl, setLectureFileUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [uploadType, setUploadType] = useState<'video' | 'file' | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/(tabs)/courses');
    }
  }, [router]);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        handleBack();
        return true;
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [handleBack])
  );

  const handleUploadSuccess = (url: string) => {
    if (uploadType === 'video') {
      setVideoUrl(url);
    } else if (uploadType === 'file') {
      setLectureFileUrl(url);
    }
    setIsUploadModalVisible(false);
    setUploadType(null);
  };

  const openUploadModal = (type: 'video' | 'file') => {
    setUploadType(type);
    setIsUploadModalVisible(true);
  };

  const handleSubmit = async () => {
    if (isAddingTopicToCourse) {
      if (!topic) {
        Burnt.toast({ title: 'Missing fields', message: 'Please provide a topic name', preset: 'error' });
        return;
      }
      if (!videoUrl) {
        Burnt.toast({ title: 'Missing media', message: 'Please upload a video or attach a link', preset: 'error' });
        return;
      }
      if (!agreed && videoUrl) {
        Burnt.toast({ title: 'Action Required', message: 'Please acknowledge rights to this video', preset: 'error' });
        return;
      }

      setIsSubmitting(true);
      try {
        await addLessonRequest(courseId as string, {
          title: topic,
          description: '',
          videoUrl: videoUrl,
          pdfUrl: lectureFileUrl,
          durationMinutes: 10,
          isFreePreview: true
        });
        queryClient.invalidateQueries({ queryKey: ['course', courseId] });
        Burnt.toast({ title: 'Success', message: 'Topic added successfully!', preset: 'done' });
        router.back();
      } catch (error: any) {
        Burnt.toast({ title: 'Error', message: error.response?.data?.message || 'Failed to add topic', preset: 'error' });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (!courseCode || !level || !creditUnit || !courseTitle || !topic || !description) {
      Burnt.toast({ title: 'Missing fields', message: 'Please fill in all text fields', preset: 'error' });
      return;
    }

    const validLevels = [100, 200, 300, 400, 500, 600];
    const parsedLevel = parseInt(level.replace(/\D/g, ''));
    if (!validLevels.includes(parsedLevel)) {
      Burnt.toast({ title: 'Invalid level', message: 'Level must be 100, 200, 300, 400, 500, or 600', preset: 'error' });
      return;
    }
    if (!lectureFileUrl && !videoUrl) {
      Burnt.toast({ title: 'Missing media', message: 'Please upload a lecture file or video', preset: 'error' });
      return;
    }
    if (!agreed && videoUrl) {
      Burnt.toast({ title: 'Action Required', message: 'Please acknowledge rights to this video', preset: 'error' });
      return;
    }

    setIsSubmitting(true);
    try {
      const ytThumb = videoUrl ? getYoutubeThumbnail(videoUrl) : null;
      // 1. Create the Course
      const newCourse = await createCourseRequest({
        title: courseTitle,
        category: courseCode,
        description: description,
        level: parsedLevel,
        creditUnit: parseInt(creditUnit) || 0,
        price: 0,
        thumbnailUrl: ytThumb || undefined,
      });

      // 2. Add the first Lesson
      if (newCourse && newCourse.id) {
        await addLessonRequest(newCourse.id, {
          title: topic,
          description: description,
          videoUrl: videoUrl,
          pdfUrl: lectureFileUrl,
          durationMinutes: 10,
          orderIndex: 1,
          isFreePreview: true
        });

        queryClient.invalidateQueries({ queryKey: ['courses'] });
        queryClient.invalidateQueries({ queryKey: ['courses-infinite'] });
        router.replace({ pathname: '/(tabs)/course-outline', params: { courseId: newCourse.id } });
      }
    } catch (error: any) {
      Burnt.toast({ title: 'Error', message: error.response?.data?.message || 'Failed to create course', preset: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="STUDY"
        isGradient
        left={
          <TouchableOpacity onPress={handleBack}>
            <Ionicons name="arrow-back" size={22} color={COLORS.white} />
          </TouchableOpacity>
        }
        right={
          <View style={styles.avatarContainer}>
            <Avatar uri={user?.profileImage} size={32} />
          </View>
        }
      />

      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 0, paddingBottom: 100 }}
        bottomOffset={62}
        keyboardShouldPersistTaps="handled"
      >
        {/* Hero Banner with Image */}
        <View style={[styles.heroBanner, { backgroundColor: COLORS.darkPurple, overflow: 'hidden' }]}>
          <View style={styles.heroOverlay}>
            <View style={styles.levelBadge}>
              <AppText style={styles.levelBadgeText}>{user?.level || '100L'}</AppText>
            </View>
            <AppText style={styles.deptCode}>{(user?.department || user?.courseOfStudy || 'NO DEPT. SET').toUpperCase()}</AppText>
            <AppText style={styles.thanksText}>THANK YOU FOR YOUR SUPPORT</AppText>
          </View>
        </View>

        {/* Custom Tabs */}
        <View style={styles.tabsContainer}>
          {/* Active Tab Wrapper */}
          <View style={{ flex: 1, backgroundColor: COLORS.darkPurple }}>
            <View style={[styles.tab, styles.activeTab]}>
              <AppText style={[styles.tabText, styles.activeTabText]}>
                {isAddingTopicToCourse ? 'ADD A TOPIC' : 'ADD A COURSE'}
              </AppText>
            </View>
          </View>

          {/* Inactive Tab Wrapper */}
          <View style={{ flex: 1, backgroundColor: COLORS.milky }}>
            <TouchableOpacity 
              activeOpacity={0.8}
              onPress={() => setComingSoonVisible(true)}
              style={[styles.tab, { backgroundColor: COLORS.darkPurple, borderBottomLeftRadius: 16 }]}
            >
              <AppText style={styles.tabText}>
                SUGGEST A COURSE
              </AppText>
            </TouchableOpacity>
          </View>
        </View>

        {/* Form Container */}
        <View style={styles.formContainer}>
          {!isAddingTopicToCourse && (
            <View>
              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                  <AppText style={styles.label}>COURSE CODE</AppText>
                  <CustomInput value={courseCode} onChangeText={setCourseCode} placeholder="e.g. MCB 101" />
                </View>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <AppText style={styles.label}>LEVEL</AppText>
                  <CustomInput value={level} onChangeText={setLevel} keyboardType="numeric" placeholder="e.g. 100L" />
                </View>
              </View>

              <View style={[styles.inputGroup, { width: '48%' }]}>
                <AppText style={styles.label}>CREDIT UNIT</AppText>
                <CustomInput value={creditUnit} onChangeText={setCreditUnit} keyboardType="numeric" placeholder="e.g. 3" />
              </View>

              <View style={styles.inputGroup}>
                <AppText style={styles.label}>COURSE TITLE</AppText>
                <CustomInput value={courseTitle} onChangeText={setCourseTitle} placeholder="e.g. GENERAL MICROBIOLOGY" />
              </View>

              <View style={styles.inputGroup}>
                <AppText style={styles.label}>COURSE DESCRIPTION</AppText>
                <CustomInput
                  value={description}
                  onChangeText={setDescription}
                  placeholder="e.g. A brief overview of the course"
                  multiline={true}
                />
              </View>
            </View>
          )}

          <View style={styles.inputGroup}>
            <AppText style={styles.label}>TOPIC</AppText>
            <CustomInput value={topic} onChangeText={setTopic} placeholder="e.g. INTRODUCTION" />
          </View>

          {!isAddingTopicToCourse && (
            <View style={styles.inputGroup}>
              <AppText style={styles.label}>UPLOAD LECTURE FILE</AppText>
              <TouchableOpacity style={styles.uploadArea} onPress={() => openUploadModal('file')}>
                <AppText style={styles.uploadText}>{lectureFileUrl ? 'FILE UPLOADED ✅' : 'ADD FILE'}</AppText>
                <AppText style={styles.uploadFormat}>FORMAT: PDF / DOC / IMG</AppText>
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.inputGroup}>
            <AppText style={styles.label}>UPLOAD VIDEO FILE / LINK</AppText>
            <TouchableOpacity style={[styles.uploadArea, { paddingVertical: 14 }]} onPress={() => openUploadModal('video')}>
              <AppText style={styles.uploadText}>
                {videoUrl
                  ? (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be') || videoUrl.includes('vimeo.com') || (videoUrl.includes('http') && !videoUrl.includes('firebasestorage') && !videoUrl.includes('cloudinary')) ? 'LINK ATTACHED ✅' : 'VIDEO UPLOADED ✅')
                  : 'UPLOAD VIDEO / LINK'}
              </AppText>
            </TouchableOpacity>
          </View>

          {/* Checkbox */}
          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() => setAgreed(!agreed)}
            >
              {agreed && <Ionicons name="checkmark" size={16} color="#000" />}
            </TouchableOpacity>
            <AppText style={styles.checkboxText}>
              I ACKNOWLEDGE THE I OWN THE RIGHT TO THIS VIDEO
            </AppText>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[styles.submitBtn, isSubmitting && { opacity: 0.7 }]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <AppText style={styles.submitBtnText}>SUBMIT FOR REVIEW</AppText>
            )}
          </TouchableOpacity>
          <AppText style={styles.reviewNote}>
            USUALLY TAKES UPTO 24HRS FOR REVIEW
          </AppText>
        </View>
      </KeyboardAwareScrollView>

      <ComingSoonModal
        visible={comingSoonVisible}
        onClose={() => setComingSoonVisible(false)}
        title="SUGGEST A COURSE"
      />


      <UploadFileModal
        isVisible={isUploadModalVisible}
        onClose={() => setIsUploadModalVisible(false)}
        onUploadSuccess={handleUploadSuccess}
        title={uploadType === 'video' ? 'UPLOAD VIDEO OR LINK' : 'UPLOAD FILE'}
        pickerType={uploadType === 'video' ? 'all' : 'document'}
        folderPath="COURSES"
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  heroBanner: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.darkPurple,
    overflow: 'hidden',
  },
  heroOverlay: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    justifyContent: 'center',
  },
  levelBadge: {
    position: 'absolute',
    top: 60,
    right: 16,
    backgroundColor: COLORS.orange,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  levelBadgeText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  deptCode: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 26,
  },
  thanksText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 4,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  activeTab: {
    backgroundColor: COLORS.milky,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  tabText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  activeTabText: {
    color: COLORS.black,
  },
  formContainer: {
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputGroup: {
    marginBottom: 0,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 6,
  },
  uploadArea: {
    backgroundColor: COLORS.white,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    marginBottom: 16,
  },
  uploadText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: COLORS.black,
  },
  uploadFormat: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.black,
    marginTop: 4,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: COLORS.black,
    backgroundColor: COLORS.white,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxText: {
    color: COLORS.orangeAccent,
    fontSize: 10,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  submitBtn: {
    backgroundColor: COLORS.darkPurple,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  reviewNote: {
    textAlign: 'center',
    color: COLORS.orangeAccent,
    fontSize: 10,
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginTop: 10,
  },
});

export default Index;
