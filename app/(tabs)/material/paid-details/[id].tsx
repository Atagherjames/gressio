import ScreenWrapper from '@/components/ScreenWrapper';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

const TAB_BAR_HEIGHT = 90;

import FlutterwaveCheckout from '@/components/FlutterwaveCheckout';
import { useGetCourseById } from '@/hooks/useCourses';
import { useInitializePayment, useVerifyPayment } from '@/hooks/usePayments';


export default function Index() {
  const { id, owned } = useLocalSearchParams();
  const router = useRouter();

  const isOwned = owned === 'true';

  const [checkoutData, setCheckoutData] = useState<{ txRef: string; amount: number } | null>(null);

  const { data: course, isLoading } = useGetCourseById(id as string);
  const { mutateAsync: initPayment } = useInitializePayment();
  const { mutateAsync: verifyPayment } = useVerifyPayment();

  const handleBuyNow = async () => {
    try {
      const res = await initPayment({ type: 'COURSE_PURCHASE', courseId: id as string });
      setCheckoutData({ txRef: res.txRef, amount: res.amount });
    } catch (error) {
      // Handled by hook
    }
  };

  if (checkoutData) {
    return (
      <FlutterwaveCheckout
        txRef={checkoutData.txRef}
        amount={checkoutData.amount}
        onSuccess={async (data) => {
          try {
            await verifyPayment({
              txRef: checkoutData.txRef,
              flwTransactionId: data?.transaction_id || undefined
            });
            setCheckoutData(null);
            // Redirect or refresh the screen after successful purchase
            router.replace({ pathname: '/(tabs)/material/paid-details/[id]', params: { id: id as string, owned: 'true' } });
          } catch (error) {
            // Error is handled by the hook (toast)
          }
        }}
        onCancel={() => setCheckoutData(null)}
        onInitError={() => setCheckoutData(null)}
      />
    );
  }

  if (isLoading) {
    return (
      <ScreenWrapper bg={COLORS.milky}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <View style={styles.backButtonCircle}>
            <Ionicons name="chevron-back" size={24} color={COLORS.white} />
          </View>
        </TouchableOpacity>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper bg={COLORS.milky}>


      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.canGoBack() ? router.back() : router.navigate('/(tabs)/material')}
      >
        <View style={styles.backButtonCircle}>
          <Ionicons name="chevron-back" size={24} color={COLORS.white} />
        </View>
      </TouchableOpacity>

      <ScrollView
        style={{ backgroundColor: COLORS.milky, flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Banner Area */}
        <View style={styles.bannerArea}>
          <Image
            source={course?.thumbnailUrl ? { uri: course.thumbnailUrl } : require('@/assets/images/courseillustration.png')}
            style={StyleSheet.absoluteFillObject}
            resizeMode="cover"
          />
          {/* Dark Overlay for better text readability */}
          <View style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(0,0,0,0.5)' }]} />

          <View style={styles.bannerPlaceholder}>
            <View style={styles.badgeRow}>
              <View style={styles.badge}>
                <AppText style={styles.badgeText}>BESTSELLER</AppText>
              </View>
              <View style={styles.badgeTriangle} />
            </View>

            <AppText style={styles.bannerTitle}>{course?.title || 'Loading...'}</AppText>
          </View>
        </View>

        <View style={styles.contentContainer}>
          <View style={styles.headerRow}>
            <AppText style={styles.courseTitle}>{course?.title || 'Loading...'}</AppText>
            <AppText style={styles.coursePrice}>₦{(course?.price || 0).toLocaleString()}</AppText>
          </View>

          <AppText style={styles.courseMeta}>
            {course?.lessons ? course.lessons.reduce((acc: number, l: any) => acc + l.durationMinutes, 0) : 0} mins • {course?.lessons?.length || 0} Lessons
          </AppText>

          <AppText style={styles.sectionTitle}>About this course</AppText>
          <AppText style={styles.description}>
            {course?.description || 'No description available.'}
          </AppText>


          {/* Lessons List */}
          <View style={styles.lessonsContainer}>
            {course?.lessons?.map((lesson: any, index: number) => {
              const isLocked = !isOwned && !lesson.isFreePreview;
              const formattedNumber = (index + 1).toString().padStart(2, '0');

              return (
                <View key={lesson.id} style={styles.lessonRow}>
                  <AppText style={styles.lessonNumber}>{formattedNumber}</AppText>
                  <View style={styles.lessonInfo}>
                    <AppText style={styles.lessonTitle}>{lesson.title}</AppText>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <AppText style={[styles.lessonDuration, { color: isLocked ? COLORS.greyMedium : COLORS.blue }]}>{lesson.durationMinutes} mins</AppText>
                      {!isLocked && <Ionicons name="checkmark-circle" size={12} color={COLORS.blue} style={{ marginLeft: 4 }} />}
                    </View>
                  </View>

                  <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: isLocked ? '#D1D5DB' : COLORS.blue }]}
                    disabled={isLocked}
                    onPress={() => router.navigate({
                      pathname: '/(tabs)/material/details/[id]',
                      params: {
                        id: lesson.id,
                        courseId: id as string,
                        videoUrl: encodeURIComponent(lesson.videoUrl || ''),
                        title: encodeURIComponent(lesson.title || ''),
                        description: encodeURIComponent(lesson.description || course?.description || ''),
                        pdfUrl: lesson.pdfUrl ? encodeURIComponent(lesson.pdfUrl) : '',
                        from: `/(tabs)/material/paid-details/${id}`,
                      }
                    })}
                  >
                    <Ionicons
                      name={isLocked ? "lock-closed" : "play"}
                      size={18}
                      color={COLORS.white}
                      style={!isLocked ? { marginLeft: 2 } : undefined}
                    />
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Solid Bottom Bar */}
      <View style={styles.bottomContainer}>
        {/* <TouchableOpacity style={styles.favoriteBtn}>
          <Ionicons name="star-outline" size={24} color={COLORS.orange} />
        </TouchableOpacity> */}

        {!isOwned ? (
          <TouchableOpacity style={styles.buyBtn} onPress={handleBuyNow}>
            <AppText style={styles.buyBtnText}>Buy Now</AppText>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.buyBtn}
            onPress={() => {
              if (course?.lessons && course.lessons.length > 0) {
                const firstLesson = course.lessons[0];
                router.navigate({
                  pathname: '/(tabs)/material/details/[id]',
                  params: {
                    id: firstLesson.id,
                    courseId: id as string,
                    videoUrl: encodeURIComponent(firstLesson.videoUrl || ''),
                    title: encodeURIComponent(firstLesson.title || ''),
                    description: encodeURIComponent(firstLesson.description || course?.description || ''),
                    pdfUrl: firstLesson.pdfUrl ? encodeURIComponent(firstLesson.pdfUrl) : '',
                    from: `/(tabs)/material/paid-details/${id}`,
                  }
                });
              }
            }}
          >
            <AppText style={styles.buyBtnText}>Continue Learning</AppText>
          </TouchableOpacity>
        )}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  backButton: {
    position: 'absolute',
    top: 8,
    left: 20,
    zIndex: 10,
  },
  backButtonCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerArea: {
    width: '100%',
    height: 260,
    backgroundColor: COLORS.black,
    paddingTop: 60,
    paddingHorizontal: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  bannerPlaceholder: {
    flex: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  badge: {
    backgroundColor: COLORS.yellow,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 4,
  },
  badgeText: {
    fontWeight: 'bold',
    fontSize: 10,
    color: COLORS.primary,
  },
  badgeTriangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 8,
    borderTopWidth: 12,
    borderBottomWidth: 12,
    borderLeftColor: COLORS.yellow,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    width: '90%',
  },
  contentContainer: {
    padding: 24,
    backgroundColor: COLORS.milky,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E1B4B',
    flex: 1,
  },
  coursePrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.blue,
  },
  courseMeta: {
    fontSize: 14,
    color: COLORS.greyMedium,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E1B4B',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: COLORS.greyDark,
    lineHeight: 22,
    marginBottom: 16,
  },
  visibilityIcon: {
    alignItems: 'center',
    marginBottom: 20,
  },
  lessonsContainer: {
    marginTop: 10,
  },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  lessonNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#CBD5E1', // light grey-blue
    width: 50,
  },
  lessonInfo: {
    flex: 1,
    paddingRight: 16,
  },
  lessonTitle: {
    fontSize: 16,
    color: '#1E1B4B',
    marginBottom: 4,
  },
  lessonDuration: {
    fontSize: 12,
  },
  actionBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingTop: 12, // Reduced padding
    paddingBottom: 24, // Reduced padding
    flexDirection: 'row',
    gap: 12, // Reduced gap
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 8,
  },
  favoriteBtn: {
    width: 50,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFE4E6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
  }
});
