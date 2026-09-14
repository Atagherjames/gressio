export interface UseFileUploadOptions {
  folderPath?: string;
  onSuccess?: (url: string) => void;
  onError?: (error: any) => void;
  showSuccessToast?: boolean;
}


export interface PickedFile {
  fileUri: string;
  fileName: string;
  fileExt: string;
  mimeType: string;
}

export interface PresignedUploadPayload {
  filename: string;
  fileExt: string;
  contentType?: string;
  folderPath?: string;
}

export interface UploadFileCardProps {
  title?: string;
  dropzoneTitle?: string;
  supportedText?: string;
  urlLabel?: string;
  cancelText?: string;
  uploadText?: string;
  onCancel?: () => void;
  onUploadSuccess?: (fileUrl: string, fileName?: string) => void;
  folderPath?: string;
  pickerType?: 'document' | 'image' | 'camera' | 'all';
  isUploadingExternal?: boolean;
  progressExternal?: number;
  style?: import('react-native').StyleProp<import('react-native').ViewStyle>;
}

export interface UploadFileModalProps extends UploadFileCardProps {
  isVisible: boolean;
  onClose: () => void;
}


export type DownloadSortProps = {
  isGrid: boolean;
  onChangeView: (value: boolean) => void;
  onSortPress?: () => void;
  sortOrder?: 'asc' | 'desc';
};