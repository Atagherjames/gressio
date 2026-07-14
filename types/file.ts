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
