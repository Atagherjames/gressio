import { UploadArrowIcon } from '@/components/icons/UploadArrowIcon';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { FONTS } from '@/constants/font';
import { useFileUpload } from '@/hooks/useFileUpload';
import { UploadFileCardProps, UploadFileModalProps } from '@/types/file';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import Modal from 'react-native-modal';

// ─── Modular Card Component (`UploadFileCard`) ───────────────────────────────

export function UploadFileCard({
  title = 'ADD NEW FILE',
  dropzoneTitle = 'CHOOSE FILE TO UPLOAD',
  supportedText = 'SUPPORTED FORMATS PDF, IMAGE, VIDEO AND ZIP',
  urlLabel = 'IMPORT FROM URL LINK',
  cancelText = 'CANCEL',
  uploadText = 'UPLOAD',
  onCancel,
  onUploadSuccess,
  folderPath = 'GENERAL',
  pickerType = 'all',
  isUploadingExternal,
  progressExternal,
  style,
}: UploadFileCardProps) {
  const [urlLink, setUrlLink] = useState('');
  const [selectedFile, setSelectedFile] = useState<{
    fileUri: string;
    fileName: string;
    fileExt: string;
    mimeType: string;
  } | null>(null);

  const {
    isUploading: isUploadingInternal,
    progress: progressInternal,
    uploadFile,
    pickDocument,
    pickImage,
    takePhoto,
  } = useFileUpload({
    folderPath,
    onSuccess: (url) => {
      onUploadSuccess?.(url, selectedFile?.fileName || 'Uploaded_File');
      handleReset();
    },
  });

  const isUploading = isUploadingExternal ?? isUploadingInternal;
  const progress = progressExternal ?? progressInternal;

  const handleReset = () => {
    if (!isUploading) {
      setSelectedFile(null);
      setUrlLink('');
    }
  };

  const handleCancel = () => {
    handleReset();
    onCancel?.();
  };

  const handleChooseFile = async () => {
    if (isUploading) return;
    let file: any = null;
    if (pickerType === 'image') {
      file = await pickImage();
    } else if (pickerType === 'camera') {
      file = await takePhoto();
    } else {
      file = await pickDocument(pickerType === 'document' ? 'application/pdf' : '*/*');
    }

    if (file) {
      setSelectedFile(file);
      setUrlLink('');
    }
  };

  const handleUpload = async () => {
    if (isUploading) return;

    if (selectedFile) {
      await uploadFile(
        selectedFile.fileUri,
        selectedFile.fileName,
        selectedFile.fileExt,
        selectedFile.mimeType
      );
    } else if (urlLink.trim()) {
      onUploadSuccess?.(urlLink.trim(), urlLink.trim().split('/').pop() || 'URL_Link');
      handleReset();
    }
  };

  return (
    <View style={[styles.card, style]}>
      {/* Header Title */}
      <AppText style={styles.headerTitle}>{title}</AppText>

      {/* Upload Dropzone */}
      <TouchableOpacity
        style={styles.dropzone}
        activeOpacity={0.8}
        onPress={handleChooseFile}
        disabled={isUploading}
      >
        {isUploading ? (
          <View style={styles.progressContainer}>
            <ActivityIndicator size="small" color={COLORS.red} style={{ marginBottom: 8 }} />
            <AppText style={styles.uploadingText}>
              Uploading {selectedFile?.fileName ? `"${selectedFile.fileName}"` : 'File'}...
            </AppText>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${Math.min(Math.max(5, progress), 100)}%` }]} />
            </View>
            <AppText style={styles.progressPct}>{Math.min(Math.round(progress), 100)}% Complete</AppText>
          </View>
        ) : selectedFile ? (
          <View style={styles.selectedFileContainer}>
            <View style={styles.iconBox}>
              <UploadArrowIcon />
            </View>
            <AppText style={[styles.chooseText, { color: COLORS.primary }]} numberOfLines={1}>
              {selectedFile.fileName}
            </AppText>
            <AppText style={styles.readyText}>READY FOR UPLOAD • TAP TO CHANGE</AppText>
          </View>
        ) : (
          <>
            <View style={styles.iconBox}>
              <UploadArrowIcon />
            </View>
            <AppText style={styles.chooseText}>{dropzoneTitle}</AppText>
            <AppText style={styles.supportedText}>{supportedText}</AppText>
          </>
        )}
      </TouchableOpacity>

      {/* URL Link Input Section */}
      <View style={styles.urlSection}>
        <AppText style={styles.urlLabel}>{urlLabel}</AppText>
        <TextInput
          style={styles.urlInput}
          placeholder="Add URL link"
          placeholderTextColor={COLORS.grey}
          value={urlLink}
          onChangeText={(text) => {
            setUrlLink(text);
            if (text && selectedFile) setSelectedFile(null);
          }}
          editable={!isUploading}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      {/* Bottom Action Buttons */}
      <View style={styles.btnRow}>
        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={handleCancel}
          disabled={isUploading}
        >
          <AppText style={styles.cancelText}>{cancelText}</AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.uploadBtn,
            (!selectedFile && !urlLink.trim()) || isUploading
              ? styles.uploadBtnDisabled
              : null,
          ]}
          onPress={handleUpload}
          disabled={(!selectedFile && !urlLink.trim()) || isUploading}
        >
          <AppText style={styles.uploadText}>
            {isUploading ? 'UPLOADING...' : uploadText}
          </AppText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Modular Modal Wrapper (`UploadFileModal`) ───────────────────────────────

export default function UploadFileModal({
  isVisible,
  onClose,
  onCancel,
  ...cardProps
}: UploadFileModalProps) {
  const handleModalCancel = () => {
    onCancel?.();
    onClose();
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={handleModalCancel}
      animationIn="fadeIn"
      animationInTiming={300}
      animationOut="fadeOut"
      animationOutTiming={200}
      avoidKeyboard
      backdropOpacity={0.65}
      statusBarTranslucent
    >
      <UploadFileCard {...cardProps} onCancel={handleModalCancel} />
    </Modal>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  card: {
    width: 310,
    minHeight: 380,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 22,
    alignSelf: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  headerTitle: {
    fontFamily: FONTS.opensan,
    fontSize: 16,
    fontWeight: '800',
    color: '#1F1A30',
    textAlign: 'center',
    letterSpacing: 0.5,
    marginBottom: 16,
  },
  dropzone: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#1F1A30',
    borderRadius: 2,
    paddingVertical: 20,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    minHeight: 140,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderWidth: 1.5,
    borderColor: '#1F1A30',
    backgroundColor: '#F9F9FB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  chooseText: {
    fontFamily: FONTS.opensan,
    fontSize: 14,
    fontWeight: '800',
    color: '#FF004D',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  supportedText: {
    fontFamily: FONTS.opensan,
    fontSize: 9.5,
    fontWeight: '700',
    color: '#8E8D9E',
    marginTop: 6,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  selectedFileContainer: {
    alignItems: 'center',
    width: '100%',
  },
  readyText: {
    fontFamily: FONTS.opensan,
    fontSize: 10,
    fontWeight: '700',
    color: '#1E90FF',
    marginTop: 6,
    letterSpacing: 0.3,
  },
  progressContainer: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  uploadingText: {
    fontFamily: FONTS.opensan,
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1F1A30',
    marginBottom: 10,
    textAlign: 'center',
  },
  progressBarBg: {
    width: '100%',
    height: 8,
    backgroundColor: '#E5E5EA',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FF004D',
    borderRadius: 4,
  },
  progressPct: {
    fontFamily: FONTS.opensan,
    fontSize: 12,
    fontWeight: '800',
    color: '#FF004D',
  },
  urlSection: {
    width: '100%',
    marginTop: 18,
  },
  urlLabel: {
    fontFamily: FONTS.opensan,
    fontSize: 13,
    fontWeight: '800',
    color: '#1F1A30',
    textAlign: 'center',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  urlInput: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#B6B3D0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 13.5,
    fontFamily: FONTS.opensan,
    color: '#1F1A30',
    backgroundColor: '#FFFFFF',
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 18,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#C8C9FA',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontFamily: FONTS.opensan,
    fontSize: 13,
    fontWeight: '800',
    color: '#1F1A30',
    letterSpacing: 0.5,
  },
  uploadBtn: {
    flex: 1,
    backgroundColor: '#1F1A30',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadBtnDisabled: {
    opacity: 0.45,
  },
  uploadText: {
    fontFamily: FONTS.opensan,
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
});
