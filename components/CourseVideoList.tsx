import VideoPlayerCard from '@/components/VideoPlayerCard';
import { fmtTime, formatViews } from '@/utils/format';
import { useRouter } from 'expo-router';
import React, { useCallback } from 'react';
import { FlatList, StyleSheet } from 'react-native';

// Card width (280) + right margin (16) — used for getItemLayout
const CARD_WIDTH = 296;
const CourseVideoItem = React.memo(({ item, isActive, onActivate }: any) => {
  const mappedItem = {
    id: item.id,
    title: item.title,
    sub: item.instructor?.username || 'Instructor',
    time: fmtTime(item.previewVideoDuration),
    views: formatViews(item.viewsCount, item.createdAt),
    source: item.previewVideoUrl
  };
  return (
    <VideoPlayerCard
      item={mappedItem as any}
      isActive={isActive}
      onActivate={() => onActivate(item)}
    />
  );
});

export const CourseVideoList = ({ courses, activeVideoId }: { courses: any[], activeVideoId: number | null }) => {
  const router = useRouter();

  const handleActivate = useCallback((item: any) => {
    router.navigate({
      pathname: '/(tabs)/material/details/[id]',
      params: {
        id: String(item.id),
        videoUrl: item.previewVideoUrl ? encodeURIComponent(item.previewVideoUrl) : '',
        title: item.title ? encodeURIComponent(item.title) : '',
        description: item.description ? encodeURIComponent(item.description) : '',
        pdfUrl: item.pdfUrl ? encodeURIComponent(item.pdfUrl) : '',
        from: '/(tabs)/material/student'
      },
    });
  }, [router]);

  const renderItem = useCallback(({ item }: any) => (
    <CourseVideoItem
      item={item}
      isActive={activeVideoId === item.id}
      onActivate={handleActivate}
    />
  ), [activeVideoId, handleActivate]);

  return (
    <FlatList
      data={courses || []}
      keyExtractor={(item: any) => item.id.toString()}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 14 }}
      style={styles.videoScrollSection}
      renderItem={renderItem}
      // Performance tuning
      getItemLayout={(_data, index) => ({
        length: CARD_WIDTH,
        offset: CARD_WIDTH * index,
        index,
      })}
      initialNumToRender={3}
      maxToRenderPerBatch={2}
      windowSize={5}
      removeClippedSubviews
    />
  );
};

const styles = StyleSheet.create({
  videoScrollSection: {
    marginTop: 16,
  }
});

export default CourseVideoList;
