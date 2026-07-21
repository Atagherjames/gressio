/**
 * UseFileUploadOptions
 * Options passed to useFileUpload() to configure upload behaviour.
 */
export interface UseFileUploadOptions {
  /** S3 folder path e.g. 'profile-images', 'posts', 'clips' */
  folderPath?: string;
  /** Called with the final public URL on successful upload */
  onSuccess?: (url: string) => void;
  /** Called with the error on failed upload */
  onError?: (error: any) => void;
  /** Set to false to suppress the success toast. Defaults to true. */
  showSuccessToast?: boolean;
}

/**
 * UploadedFile
 * Shape of a file after it has been picked (before upload).
 */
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
