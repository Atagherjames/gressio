import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useFileUpload } from '@/hooks/useFileUpload';
import { useCreatePost } from '@/hooks/usePost';
import { Ionicons } from '@expo/vector-icons';
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView, BottomSheetTextInput } from '@gorhom/bottom-sheet';
import * as VideoThumbnails from 'expo-video-thumbnails';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Dimensions, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CreateClipSheetProps } from '@/types/clips';
import Spinner from 'react-native-loading-spinner-overlay';


const { width: SCREEN_WIDTH } = Dimensions.get('window');

const CreateClipSheet: React.FC<CreateClipSheetProps> = ({ onClose }) => {
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [youtubeLink, setYoutubeLink] = useState('');
  const [inputMode, setInputMode] = useState<'upload' | 'youtube'>('upload');
  
  const [selectedVideo, setSelectedVideo] = useState<{
    fileUri: string;
    fileName: string;
    fileExt: string;
    mimeType: string;
  } | null>(null);
  const [thumbnailUri, setThumbnailUri] = useState<string | null>(null);

  const { pickVideo, uploadFile, isUploading } = useFileUpload({ folderPath: 'CLIPS' });
  const { mutate: createPost, isPending: isCreating } = useCreatePost();
  const insets = useSafeAreaInsets();

  const isBusy = isUploading || isCreating;

  useEffect(() => {
    bottomSheetRef.current?.present();
  }, []);

  const player = useVideoPlayer(selectedVideo?.fileUri || '', (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });

  const handlePickVideo = async () => {
    const video = await pickVideo();
    if (video) {
      setSelectedVideo(video);
      try {
        const { uri } = await VideoThumbnails.getThumbnailAsync(video.fileUri, {
          time: 1000,
        });
        setThumbnailUri(uri);
      } catch (e) {
        console.warn(e);
      }
    }
  };

  const getYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const handlePost = async () => {
    if (isBusy) return;

    if (inputMode === 'youtube') {
      if (!youtubeLink.trim()) return;
      const ytId = getYoutubeId(youtubeLink);
      const thumb = ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : undefined;
      
      createPost({
        type: 'CLIP',
        mediaUrl: youtubeLink.trim(),
        title: title.trim(),
        description: description.trim(),
        thumbnailUrl: thumb,
      }, {
        onSettled: () => bottomSheetRef.current?.close(),
      });
      return;
    }

    // Upload mode
    if (!selectedVideo) return;
    
    try {
      let uploadedThumbUrl = '';
      if (thumbnailUri) {
         uploadedThumbUrl = await uploadFile(thumbnailUri, `THUMB_${Date.now()}.jpg`, 'jpg', 'image/jpeg') || '';
      }

      const uploadedVideoUrl = await uploadFile(
        selectedVideo.fileUri,
        selectedVideo.fileName,
        selectedVideo.fileExt,
        selectedVideo.mimeType
      );

      if (uploadedVideoUrl) {
        createPost({
          type: 'CLIP',
          mediaUrl: uploadedVideoUrl,
          title: title.trim(),
          description: description.trim(),
          thumbnailUrl: uploadedThumbUrl,
        }, {
          onSettled: () => bottomSheetRef.current?.close(),
        });
      } else {
        bottomSheetRef.current?.close();
      }
    } catch (e) {
      bottomSheetRef.current?.close();
    }
  };

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      index={0}
      snapPoints={['95%', '100%']}
      enableDynamicSizing={false}
      enablePanDownToClose={!isBusy}
      onDismiss={onClose}
      keyboardBehavior="extend"
      keyboardBlurBehavior="restore"
      backdropComponent={(props) => (
        <BottomSheetBackdrop {...props} opacity={0.5} disappearsOnIndex={-1} appearsOnIndex={0} pressBehavior="close" />
      )}
      handleIndicatorStyle={styles.handleBar}
      backgroundStyle={styles.background}
    >
      <Spinner visible={isBusy} color={COLORS.primary} />
      <View style={styles.header}>
        <AppText style={styles.headerTitle}>Create Clip</AppText>
        <TouchableOpacity onPress={() => !isBusy && bottomSheetRef.current?.close()}>
          <Ionicons name="close" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <BottomSheetScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.tabsRow}>
          <TouchableOpacity 
            style={[styles.tab, inputMode === 'upload' && styles.activeTab]}
            onPress={() => setInputMode('upload')}
          >
            <AppText style={[styles.tabText, inputMode === 'upload' && styles.activeTabText]}>Upload Video</AppText>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, inputMode === 'youtube' && styles.activeTab]}
            onPress={() => setInputMode('youtube')}
          >
            <AppText style={[styles.tabText, inputMode === 'youtube' && styles.activeTabText]}>YouTube Link</AppText>
          </TouchableOpacity>
        </View>

        {inputMode === 'upload' ? (
          <View style={styles.uploadSection}>
            {selectedVideo ? (
              <View style={styles.previewContainer}>
                <VideoView 
                  player={player} 
                  style={styles.videoPreview} 
                  contentFit="cover"
                  nativeControls={false}
                />
                <TouchableOpacity style={styles.changeVideoBtn} onPress={handlePickVideo} disabled={isBusy}>
                  <Ionicons name="refresh" size={16} color={COLORS.white} />
                  <AppText style={styles.changeVideoText}>Change Video</AppText>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.dropzone} onPress={handlePickVideo}>
                <Ionicons name="cloud-upload-outline" size={48} color={COLORS.primary} />
                <AppText style={styles.dropzoneText}>Tap to select a video</AppText>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <View style={styles.youtubeSection}>
            <CustomInput
              placeholder="Paste YouTube Link here..."
              value={youtubeLink}
              onChangeText={setYoutubeLink}
              editable={!isBusy}
              InputComponent={BottomSheetTextInput}
            />
            {youtubeLink ? (
               <View style={styles.ytPreviewBox}>
                 {getYoutubeId(youtubeLink) ? (
                   <Image 
                     source={{ uri: `https://img.youtube.com/vi/${getYoutubeId(youtubeLink)}/hqdefault.jpg` }}
                     style={styles.ytThumb}
                   />
                 ) : (
                   <AppText style={styles.invalidYt}>Invalid YouTube Link</AppText>
                 )}
               </View>
            ) : null}
          </View>
        )}

        <View style={styles.formSection}>
          <AppText style={styles.inputLabel}>Title</AppText>
          <CustomInput
            placeholder="Give your clip a catchy title"
            value={title}
            onChangeText={setTitle}
            editable={!isBusy}
            maxLength={60}
            InputComponent={BottomSheetTextInput}
          />

          <AppText style={styles.inputLabel}>Description</AppText>
          <CustomInput
            placeholder="Tell us more about this clip..."
            value={description}
            onChangeText={setDescription}
            editable={!isBusy}
            multiline
            style={{ height: 100, textAlignVertical: 'top' }}
            maxLength={250}
            InputComponent={BottomSheetTextInput}
          />
        </View>

        <TouchableOpacity 
          style={[styles.postBtn, isBusy && styles.postBtnDisabled, { marginTop: 30, marginBottom: Math.max(insets.bottom, 16) }]} 
          onPress={handlePost}
          disabled={isBusy || (inputMode === 'upload' ? !selectedVideo : !getYoutubeId(youtubeLink))}
        >
          <AppText style={styles.postBtnText}>Post Clip</AppText>
        </TouchableOpacity>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  background: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: '#D1D5DB',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: COLORS.primary,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontFamily: FONTS.opensan,
    fontSize: 14,
    color: COLORS.greyDark,
    fontWeight: '600',
  },
  activeTabText: {
    color: COLORS.primary,
  },
  uploadSection: {
    marginBottom: 20,
  },
  youtubeSection: {
    marginBottom: 20,
  },
  dropzone: {
    width: '100%',
    height: 160,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  dropzoneText: {
    marginTop: 12,
    fontFamily: FONTS.opensan,
    color: COLORS.primary,
    fontWeight: '600',
  },
  previewContainer: {
    width: '100%',
    height: (SCREEN_WIDTH - 40) * (9 / 16),
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  videoPreview: {
    flex: 1,
  },
  changeVideoBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  changeVideoText: {
    color: COLORS.white,
    fontSize: 12,
    fontFamily: 'Inter-Bold',
  },
  ytPreviewBox: {
    width: '100%',
    height: (SCREEN_WIDTH - 40) * (9 / 16),
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  ytThumb: {
    width: '100%',
    height: '100%',
  },
  invalidYt: {
    color: COLORS.red,
    fontFamily: FONTS.opensan,
  },
  formSection: {
    marginTop: 10,
  },
  inputLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: COLORS.primary,
    marginBottom: 6,
    marginLeft: 4,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#fff',
  },
  postBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  postBtnDisabled: {
    opacity: 0.6,
  },
  postBtnText: {
    color: COLORS.white,
    fontFamily: 'Inter-Bold',
    fontSize: 16,
  }
});

export default CreateClipSheet;
