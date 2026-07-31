import AppText from '@/components/ui/AppText';
import CustomInput from '@/components/ui/CustomInput';
import COLORS from '@/constants/colors';
import { CAMPUSES, FACULTIES } from '@/constants/data';
import { useFileUpload } from '@/hooks/useFileUpload';
import { AdCampaign, AdPlacement, CreateAdPayload } from '@/types/advert';
import * as Burnt from '@/utils/toast';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import ReactNativeModal from 'react-native-modal';

interface PostAdModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateAdPayload | Partial<CreateAdPayload>) => Promise<void>;
  initialData?: AdCampaign;
}

const DURATIONS = [
  { label: '24 Hours (Daily Story)', hours: 24, price: '₦1,000' },
  { label: '48 Hours (2 Days Promo)', hours: 48, price: '₦1,800' },
  { label: '72 Hours (3 Days Flash)', hours: 72, price: '₦2,500' },
  { label: '168 Hours (7 Days Campaign)', hours: 168, price: '₦5,000' },
];

const PLACEMENTS: { label: string; value: AdPlacement }[] = [
  { label: '24h Story Circle', value: 'STORY_24H' },
  { label: 'Sponsored Grid Card', value: 'SPONSORED_GRID' },
];

export default function PostAdModal({ visible, onClose, onSubmit, initialData }: PostAdModalProps) {
  const [title, setTitle] = useState('');
  const [advertiserName, setAdvertiserName] = useState('');
  const [ctaText, setCtaText] = useState('');
  const [ctaActionUrl, setCtaActionUrl] = useState('');
  const [durationHours, setDurationHours] = useState(24);
  const [placement, setPlacement] = useState<AdPlacement>('STORY_24H');
  const [selectedCampus, setSelectedCampus] = useState('ALL');
  const [selectedFaculty, setSelectedFaculty] = useState('ALL');
  const [loading, setLoading] = useState(false);

  const { uploadFile, isUploading, pickImage } = useFileUpload({ folderPath: 'ADS', showSuccessToast: false });
  // We'll store the full object returned by pickImage so we have everything ready for upload
  const [selectedFile, setSelectedFile] = useState<{ fileUri: string; fileName: string; fileExt: string; mimeType: string } | null>(null);

  React.useEffect(() => {
    if (visible && initialData) {
      setTitle(initialData.title || '');
      setAdvertiserName(initialData.advertiserName || '');
      setCtaText(initialData.ctaText || '');
      setCtaActionUrl(initialData.ctaActionUrl || '');
      setDurationHours(initialData.durationHours || 24);
      setPlacement(initialData.placement || 'STORY_24H');
      setSelectedCampus(initialData.targetUniversities?.[0] || 'ALL');
      setSelectedFaculty(initialData.targetFaculties?.[0] || 'ALL');
      setSelectedFile(
        initialData.mediaUrl
          ? { fileUri: initialData.mediaUrl, fileName: 'existing', fileExt: 'jpg', mimeType: 'image/jpeg' }
          : null
      );
    }
  }, [visible, initialData]);

  const handleModalHide = () => {
    if (!initialData) {
      setTitle('');
      setAdvertiserName('');
      setCtaText('');
      setCtaActionUrl('');
      setDurationHours(24);
      setPlacement('STORY_24H');
      setSelectedCampus('ALL');
      setSelectedFaculty('ALL');
      setSelectedFile(null);
    }
  };

  const handlePickImage = async () => {
    const result = await pickImage([1, 1], false); // no cropping, use whole image
    if (result) {
      setSelectedFile(result);
    }
  };

  const handlePost = async () => {
    if (!title.trim() || !advertiserName.trim() || !selectedFile) {
      Burnt.toast({
        title: 'Validation Error',
        message: 'Please fill all required fields and upload an image.',
        preset: 'error',
      });
      return;
    }
    setLoading(true);
    try {
      let finalMediaUrl = initialData?.mediaUrl;

      if (selectedFile && selectedFile.fileName !== 'existing') {
        finalMediaUrl = await uploadFile(
          selectedFile.fileUri,
          selectedFile.fileName,
          selectedFile.fileExt,
          selectedFile.mimeType
        );
      }

      if (!finalMediaUrl) {
        throw new Error('Media URL is missing');
      }

      await onSubmit({
        title,
        advertiserName,
        mediaUrl: finalMediaUrl,
        ctaText: ctaText || 'LEARN MORE',
        ctaActionUrl: ctaActionUrl || undefined,
        durationHours,
        placement,
        targetUniversities: [selectedCampus],
        targetFaculties: [selectedFaculty],
      });
      onClose();
    } catch (error: any) {
      const apiMsg = error?.response?.data?.message;
      const displayMsg = Array.isArray(apiMsg) ? apiMsg[0] : (apiMsg || error.message || 'Could not post advertisement.');
      Alert.alert('Action Failed', displayMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ReactNativeModal
      isVisible={visible}
      onBackButtonPress={onClose}
      onBackdropPress={onClose}
      onModalHide={handleModalHide}
      backdropOpacity={0.5}
      style={{ margin: 0, justifyContent: 'flex-end' }}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={300}
      animationOutTiming={300}
      useNativeDriver
      useNativeDriverForBackdrop
    >
      <Spinner visible={loading || isUploading} color={COLORS.primary} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.overlay}>
        <View style={styles.content}>
          <View style={styles.header}>
            <AppText style={styles.titleText}>
              {initialData ? 'Update Advertisement' : 'Create & Target Advertisement'}
            </AppText>
            <TouchableOpacity onPress={onClose}>
              <AppText style={styles.closeBtn}>✕</AppText>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
            <AppText style={styles.label}>Brand / Advertiser Name</AppText>
            <CustomInput
              placeholder="e.g. NPVC WORLD or DLCF CAMPUS"
              value={advertiserName}
              onChangeText={setAdvertiserName}
            />

            <AppText style={styles.label}>Campaign Title</AppText>
            <CustomInput
              placeholder="e.g. Need a Graphic Designer?"
              value={title}
              onChangeText={setTitle}
            />

            <AppText style={styles.label}>Upload Media</AppText>
            <TouchableOpacity style={styles.uploadBox} onPress={handlePickImage} activeOpacity={0.8}>
              {selectedFile ? (
                <Image source={{ uri: selectedFile.fileUri }} style={styles.previewImage} resizeMode="contain" />
              ) : (
                <View style={styles.uploadPlaceholder}>
                  <Ionicons name="cloud-upload-outline" size={32} color={COLORS.grey} />
                  <AppText style={styles.uploadText}>Tap to select image</AppText>
                </View>
              )}
            </TouchableOpacity>

            <AppText style={styles.label}>Placement Type</AppText>
            <View style={styles.row}>
              {PLACEMENTS.map((p) => (
                <TouchableOpacity
                  key={p.value}
                  style={[styles.chip, placement === p.value && styles.chipActive]}
                  onPress={() => setPlacement(p.value)}
                >
                  <AppText style={[styles.chipText, placement === p.value && styles.chipTextActive]}>
                    {p.label}
                  </AppText>
                </TouchableOpacity>
              ))}
            </View>

            <AppText style={styles.label}>Custom Duration (Hours)</AppText>
            <View style={styles.grid}>
              {DURATIONS.map((d) => (
                <TouchableOpacity
                  key={d.hours}
                  style={[styles.durationCard, durationHours === d.hours && styles.chipActive]}
                  onPress={() => setDurationHours(d.hours)}
                >
                  <AppText
                    style={[styles.chipText, durationHours === d.hours && styles.chipTextActive]}
                  >
                    {d.label}
                  </AppText>
                  {/*
                  <AppText style={[styles.priceText, durationHours === d.hours && { color: COLORS.white }]}>
                    {d.price}
                  </AppText>
                  */}
                </TouchableOpacity>
              ))}
            </View>

            <AppText style={styles.label}>Target University / Campus</AppText>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.scrollRow}
              data={CAMPUSES}
              keyExtractor={(item) => item}
              initialNumToRender={5}
              windowSize={5}
              renderItem={({ item: c }) => (
                <TouchableOpacity
                  style={[styles.chip, selectedCampus === c && styles.chipActive]}
                  onPress={() => setSelectedCampus(c)}
                >
                  <AppText style={[styles.chipText, selectedCampus === c && styles.chipTextActive]}>
                    {c}
                  </AppText>
                </TouchableOpacity>
              )}
            />

            <AppText style={styles.label}>Target Faculty</AppText>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.scrollRow}
              data={FACULTIES}
              keyExtractor={(item) => item}
              initialNumToRender={5}
              windowSize={5}
              renderItem={({ item: f }) => (
                <TouchableOpacity
                  style={[styles.chip, selectedFaculty === f && styles.chipActive]}
                  onPress={() => setSelectedFaculty(f)}
                >
                  <AppText style={[styles.chipText, selectedFaculty === f && styles.chipTextActive]}>
                    {f}
                  </AppText>
                </TouchableOpacity>
              )}
            />
          </ScrollView>

          <TouchableOpacity
            style={styles.submitBtn}
            activeOpacity={0.8}
            onPress={handlePost}
            disabled={loading}
          >
            <AppText style={styles.submitBtnText}>
              {initialData ? 'Save Changes' : `Launch Advertisement (${durationHours}h)`}
            </AppText>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ReactNativeModal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '75%',
    padding: 16,
    paddingBottom: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },
  closeBtn: {
    fontSize: 18,
    color: COLORS.grey,
    padding: 4,
  },
  body: {
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 12,
    marginBottom: 6,
  },
  uploadBox: {
    width: '100%',
    height: 120,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#F9FAFB',
    marginBottom: 4,
  },
  uploadPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadText: {
    marginTop: 8,
    fontSize: 12,
    color: COLORS.grey,
  },
  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  scrollRow: {
    flexDirection: 'row',
  },
  grid: {
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 12,
    color: COLORS.primary,
  },
  chipTextActive: {
    color: COLORS.white,
    fontWeight: '600',
  },
  durationCard: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.secondary,
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  submitBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
});
