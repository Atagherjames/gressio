import apiClient from '@/api/interceptor';
import { PresignedUploadPayload } from '@/types/file';
import axios from 'axios';

// ─── Storage / S3 ─────────────────────────────────────────────────────────



function getMimeTypeFromExt(ext?: string): string {
  const cleanExt = (ext || '').replace(/^\./, '').toLowerCase();
  switch (cleanExt) {
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    case 'png':
      return 'image/png';
    case 'webp':
      return 'image/webp';
    case 'gif':
      return 'image/gif';
    case 'mp4':
      return 'video/mp4';
    case 'webm':
      return 'video/webm';
    case 'mov':
      return 'video/quicktime';
    case 'pdf':
      return 'application/pdf';
    default:
      return 'image/jpeg';
  }
}

/**
 * Request a signed S3 PUT URL from the backend.
 * Maps to: POST /storage/presigned-upload-url
 */
export const generateUploadUrl = async (payload: PresignedUploadPayload) => {
  const contentType = payload.contentType || getMimeTypeFromExt(payload.fileExt);
  let folder = (payload.folderPath || 'GENERAL').toUpperCase();
  const allowedFolders = ['PROFILE', 'COURSES', 'ASSIGNMENTS', 'POSTS', 'BADGES', 'GENERAL'];
  if (!allowedFolders.includes(folder)) {
    folder = 'GENERAL';
  }

  const { data } = await apiClient.post('/storage/presigned-upload-url', {
    fileName: payload.filename,
    contentType,
    folder,
  });

  return {
    ...data,
    uploadURL: data?.uploadUrl || data?.uploadURL,
    fileUrl: data?.fileUrl,
    key: data?.key,
  };
};

/**
 * Upload a file directly to S3 using the signed PUT URL.
 * Includes live progress tracking via onProgress callback.
 */
export const uploadImageToS3 = async (
  presignedUrl: string,
  fileUri: string,
  mimeType: string,
  onProgress?: (progressPercentage: number) => void,
): Promise<boolean> => {
  try {
    const response = await fetch(fileUri);
    const blob = await response.blob();

    await axios.put(presignedUrl, blob, {
      headers: { 'Content-Type': mimeType },
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total && onProgress) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percentCompleted);
        }
      },
    });

    return true;
  } catch (error) {
    console.error('[S3 Upload] Failed:', error);
    return false;
  }
};

// ─── User Profile ──────────────────────────────────────────────────────────

export const updateProfileRequest = async (payload: {
  bio?: string;
  profileImage?: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  gender?: string;
  university?: string;
  courseOfStudy?: string;
  [key: string]: any;
}) => {
  const { data } = await apiClient.patch('/users/profile', payload);
  return data;
};

export const getProfileRequest = async (username: string) => {
  const { data } = await apiClient.get(`/users/profile/${username}`);
  return data;
};

export const followUserRequest = async (username: string) => {
  const { data } = await apiClient.post(`/users/${username}/follow`);
  return data;
};
