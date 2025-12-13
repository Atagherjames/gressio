import CourseCard from '@/components/CourseCard';
import DownloadsSortRow from '@/components/downloads/DownloadSortRow';
import DownloadsTabs from '@/components/downloads/DownloadTabs';
import PdfItem from '@/components/downloads/PdfItem';
import ProfileSettingIcon from '@/components/icons/ProfileSetting';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

const TAB_BAR_HEIGHT = 90;

const pdfs = [
  { id: '1', code: 'MAC 305', title: 'MassComm, Broadcast Journalism, Notes.pdf', date: 'Dec 11, 2025' },
  { id: '2', code: 'MAC 210', title: 'Data Management Handout.pdf', date: 'Dec 10, 2025' },
];

const images = [
  { id: '1', uri: require('@/assets/images/courseone.jpg') },
  { id: '2', uri: require('@/assets/images/courseone.jpg') },
  { id: '3', uri: require('@/assets/images/courseone.jpg') },
  { id: '4', uri: require('@/assets/images/courseone.jpg') },
];

const videos = [
  {
    id: '1',
    title: 'Data Management',
    label: 'See Course',
    image: require('@/assets/images/courseone.jpg'),
  },
  {
    id: '2',
    title: 'Data Management',
    label: 'See Course',
    image: require('@/assets/images/coursetwo.jpg'),
  },
];

export type DownloadsTab = 'PDFs' | 'Images' | 'Videos';

const Index = () => {
  const [activeTab, setActiveTab] = useState<DownloadsTab>('PDFs');
  const [isGrid, setIsGrid] = useState(true);

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="Downloads"
        backgroundColor={COLORS.milky}
        titleColor={'#312E3F'}
        right={
          <TouchableOpacity onPress={() => router.push('/space/settings')}>
            <ProfileSettingIcon width={24} height={24} color="#312E3F" />
          </TouchableOpacity>
        }
      />

      <ScrollView
        style={{ backgroundColor: COLORS.milky }}
        contentContainerStyle={{
          paddingBottom: TAB_BAR_HEIGHT,
          paddingTop: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <DownloadsTabs activeTab={activeTab} onChangeTab={setActiveTab} />

        <DownloadsSortRow isGrid={isGrid} onChangeView={setIsGrid} />

        {activeTab === 'PDFs' && (
          <View style={styles.sectionWrapper}>
            {pdfs.map(item => (
              <PdfItem
                key={item.id}
                item={item}
                onOpen={() => {}}
                onDelete={() => {}}
              />
            ))}
          </View>
        )}

        {activeTab === 'Images' && (
          <View
            style={[
              isGrid ? styles.imagesGrid : styles.imagesList,
              styles.sectionWrapper,
            ]}
          >
            {images.map(item => (
              <View
                key={item.id}
                style={isGrid ? styles.imageItemGrid : styles.imageItemList}
              >
                <Image
                  source={item.uri}
                  style={isGrid ? styles.imageThumbGrid : styles.imageThumbList}
                  resizeMode="cover"
                />
              </View>
            ))}
          </View>
        )}

        {activeTab === 'Videos' && (
          <View
            style={[
              isGrid ? styles.videosGrid : styles.videosList,
              styles.sectionWrapper,
            ]}
          >
            {videos.map(video => (
              <CourseCard
                key={video.id}
                course={video}
                fullWidth={!isGrid}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  sectionWrapper: {
    paddingHorizontal: 14,
    marginTop: 12,
  },

  // Images
  imagesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  imagesList: {
    flexDirection: 'column',
  },

  imageItemGrid: {
    width: '48%',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
    backgroundColor: '#ddd',
  },
  imageItemList: {
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
    backgroundColor: '#ddd',
  },

  imageThumbGrid: {
    width: '100%',
    height: 150,
  },
  imageThumbList: {
    width: '100%',
    height: 180,
  },

  // Videos
  videosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  videosList: {
    flexDirection: 'column',
  },
});

export default Index;
