import CourseCard from '@/components/CourseCard';
import DownloadsSortRow from '@/components/downloads/DownloadSortRow';
import DownloadsTabs from '@/components/downloads/DownloadTabs';
import PdfItem from '@/components/downloads/PdfItem';
import ProfileSettingIcon from '@/components/icons/ProfileSetting';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { getSecureItem, saveSecureItem } from '@/hooks/function';
import { useTabStore } from '@/store/tabStore';
import { DownloadsTab } from '@/types/screen';
import { toast } from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import { getContentUriAsync } from 'expo-file-system/legacy';
import * as IntentLauncher from 'expo-intent-launcher';
import { router, useFocusEffect } from 'expo-router';
import * as Sharing from 'expo-sharing';
import React, { useCallback, useState } from 'react';
import {
  BackHandler,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

const TAB_BAR_HEIGHT = 90;

const Index = () => {
  const [activeTab, setActiveTab] = useState<DownloadsTab>('PDFs');
  const [isGrid, setIsGrid] = useState(true);
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [downloadedMaterials, setDownloadedMaterials] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      const loadDownloads = async () => {
        const stored = await getSecureItem<any[]>('downloaded_materials');
        if (stored) {
          setDownloadedMaterials(stored);
        }
      };
      loadDownloads();
    }, [])
  );

  const documentExtensions = ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'txt'];
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
  const videoExtensions = ['mp4', 'mkv', 'mov', 'avi'];

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc');
  };

  const sortItems = (items: any[]) => {
    return [...items].sort((a, b) => {
      const valA = new Date(a.date || a.createdAt || 0).getTime() || a.title || a.id || '';
      const valB = new Date(b.date || b.createdAt || 0).getTime() || b.title || b.id || '';

      if (sortOrder === 'desc') {
        return valA < valB ? 1 : valA > valB ? -1 : 0;
      }
      return valA > valB ? 1 : valA < valB ? -1 : 0;
    });
  };

  const documentFiles = sortItems(downloadedMaterials.filter(item => documentExtensions.includes(item.extension?.toLowerCase() || 'pdf')));
  const imageFiles = sortItems(downloadedMaterials.filter(item => imageExtensions.includes(item.extension?.toLowerCase() || '')));
  const videoFiles = sortItems(downloadedMaterials.filter(item => videoExtensions.includes(item.extension?.toLowerCase() || '')));

  const hasItems =
    (activeTab === 'PDFs' && documentFiles.length > 0) ||
    (activeTab === 'Images' && imageFiles.length > 0) ||
    (activeTab === 'Videos' && videoFiles.length > 0);

  const getMimeType = (uri: string) => {
    const ext = uri.split('.').pop()?.toLowerCase() || '';
    if (ext === 'pdf') return 'application/pdf';
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) return `image/${ext === 'jpg' ? 'jpeg' : ext}`;
    if (['mp4', 'mov', 'mkv', 'avi'].includes(ext)) return `video/${ext === 'mov' ? 'quicktime' : 'mp4'}`;
    if (['doc', 'docx'].includes(ext)) return 'application/msword';
    if (['ppt', 'pptx'].includes(ext)) return 'application/vnd.ms-powerpoint';
    if (['xls', 'xlsx'].includes(ext)) return 'application/vnd.ms-excel';
    if (ext === 'txt') return 'text/plain';
    return '*/*';
  };

  const handleOpenFile = async (itemOrUri: any) => {
    const uri = typeof itemOrUri === 'string' ? itemOrUri : itemOrUri?.uri || '';
    const title = typeof itemOrUri === 'string' ? 'Document' : itemOrUri?.title || 'Document';
    const ext = (typeof itemOrUri === 'string' ? uri.split('.').pop() : itemOrUri?.extension) || uri.split('.').pop() || '';
    const cleanExt = ext.toLowerCase();

    // Documents and Images open directly inside the app with DocumentViewer
    const inAppExtensions = ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'txt', 'csv', 'jpg', 'jpeg', 'png', 'webp', 'gif'];

    if (inAppExtensions.includes(cleanExt)) {
      router.push({
        pathname: '/document-viewer' as any,
        params: {
          uri: encodeURIComponent(uri),
          title: encodeURIComponent(title),
          extension: cleanExt,
          from: '/(tabs)/downloads',
        },
      });
      return;
    }

    try {
      const mimeType = getMimeType(uri);

      if (Platform.OS === 'android') {
        const contentUri = await getContentUriAsync(uri);
        await IntentLauncher.startActivityAsync('android.intent.action.VIEW', {
          data: contentUri,
          flags: 1,
          type: mimeType,
        });
      } else {
        const isAvailable = await Sharing.isAvailableAsync();
        if (isAvailable) {
          await Sharing.shareAsync(uri, {
            UTI: mimeType === 'application/pdf' ? 'com.adobe.pdf' : undefined,
          });
        } else {
          toast({ title: 'Error', message: 'Viewer not available on this device', preset: 'error' });
        }
      }
    } catch (e) {
      try {
        const isAvailable = await Sharing.isAvailableAsync();
        if (isAvailable) {
          await Sharing.shareAsync(uri);
        }
      } catch {
        toast({ title: 'Error', message: 'No application found to open this file.', preset: 'error' });
      }
    }
  };

  const handleDeleteMaterial = async (id: string) => {
    const updated = downloadedMaterials.filter(material => material.id !== id);
    setDownloadedMaterials(updated);
    await saveSecureItem('downloaded_materials', updated);
  };

  const { activeTab: currentTab } = useTabStore();

  const handleBack = useCallback(() => {
    router.navigate('/(tabs)/material/student');
  }, []);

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

  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader
        title="Downloads"
        backgroundColor={COLORS.milky}
        titleColor={'#312E3F'}
        left={
          <TouchableOpacity onPress={handleBack}>
            <Ionicons name="arrow-back" size={22} color="#312E3F" />
          </TouchableOpacity>
        }
        right={
          <TouchableOpacity onPress={() => router.push('/settings')}>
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

        {hasItems && (
          <DownloadsSortRow
            isGrid={isGrid}
            onChangeView={setIsGrid}
            onSortPress={toggleSortOrder}
            sortOrder={sortOrder}
          />
        )}

        {activeTab === 'PDFs' && (
          <View style={styles.sectionWrapper}>
            {documentFiles.map(item => (
              <PdfItem
                key={item.id}
                item={{ ...item, code: item.code || item.courseId || '', category: item.category || 'Science' }}
                onOpen={() => handleOpenFile(item)}
                onDelete={() => handleDeleteMaterial(item.id)}
              />
            ))}
            {documentFiles.length === 0 && (
              <View style={{ alignItems: 'center', marginTop: 40 }}>
                <AppText style={{ color: COLORS.grey }}>No downloaded documents yet.</AppText>
              </View>
            )}
          </View>
        )}

        {activeTab === 'Images' && (
          <View
            style={[
              isGrid ? styles.imagesGrid : styles.imagesList,
              styles.sectionWrapper,
            ]}
          >
            {imageFiles.map(item => (
              <TouchableOpacity
                key={item.id}
                style={isGrid ? styles.imageItemGrid : styles.imageItemList}
                onPress={() => handleOpenFile(item)}
                onLongPress={() => handleDeleteMaterial(item.id)}
              >
                <Image
                  source={{ uri: item.uri }}
                  style={isGrid ? styles.imageThumbGrid : styles.imageThumbList}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
            {imageFiles.length === 0 && (
              <View style={{ alignItems: 'center', marginTop: 40, width: '100%' }}>
                <AppText style={{ color: COLORS.grey }}>No downloaded images yet.</AppText>
              </View>
            )}
          </View>
        )}

        {activeTab === 'Videos' && (
          <View
            style={[
              isGrid ? styles.videosGrid : styles.videosList,
              styles.sectionWrapper,
            ]}
          >
            {videoFiles.map(item => (
              <CourseCard
                key={item.id}
                course={{
                  id: item.id,
                  title: item.title,
                  label: 'Play Video',
                  videoUrl: item.uri,
                  thumbnailUri: undefined,
                }}
                fullWidth={!isGrid}
                onPress={() => handleOpenFile(item.uri)}
              />
            ))}
            {videoFiles.length === 0 && (
              <View style={{ alignItems: 'center', marginTop: 40, width: '100%' }}>
                <AppText style={{ color: COLORS.grey }}>No downloaded videos yet.</AppText>
              </View>
            )}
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
