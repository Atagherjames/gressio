import ScreenWrapper from '@/components/ScreenWrapper';
import VideoPlayerCard from '@/components/VideoPlayerCard';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { useGetCoursesInfinite } from '@/hooks/useCourses';
import { useAuthStore } from '@/store/auth';
import { fmtTime, formatViews } from '@/utils/format';
import { useRouter } from 'expo-router';
import React, { useCallback, useMemo } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';

const AllCoursesScreen = () => {
  const { user } = useAuthStore();
  const router = useRouter();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading
  } = useGetCoursesInfinite(user?.studyCategory || 'ALL', undefined, 10);

  // Flatten the pages into a single array
  const allCourses = useMemo(() => {
    if (!data) return [];
    return data.pages.flatMap((page) => page.data);
  }, [data]);

  const handleActivate = useCallback((item: any) => {
    router.push({
      pathname: '/(tabs)/material/details/[id]',
      params: {
        id: String(item.id),
        videoUrl: item.previewVideoUrl ? encodeURIComponent(item.previewVideoUrl) : '',
        title: item.title ? encodeURIComponent(item.title) : '',
        description: item.description ? encodeURIComponent(item.description) : ''
      },
    });
  }, [router]);

  const renderItem = useCallback(({ item }: any) => {
    const mappedItem = {
      id: item.id,
      title: item.title,
      sub: item.instructor?.username || 'Instructor',
      time: fmtTime(item.previewVideoDuration),
      views: formatViews(item.viewsCount, item.createdAt),
      source: item.previewVideoUrl
    };

    return (
      <View style={styles.cardContainer}>
        <VideoPlayerCard
          item={mappedItem as any}
          isActive={false}
          onActivate={() => handleActivate(item)}
        />
      </View>
    );
  }, [handleActivate]);

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader title="All Courses" />

      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={allCourses}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          onEndReached={() => {
            if (hasNextPage) fetchNextPage();
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? (
              <ActivityIndicator style={{ margin: 20 }} color={COLORS.primary} />
            ) : null
          }
        />
      )}
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  listContent: {
    paddingVertical: 20,
    alignItems: 'center' // Center the cards horizontally
  },
  cardContainer: {
    marginBottom: 20,
    width: '100%',
    alignItems: 'center'
  }
});

export default AllCoursesScreen;
