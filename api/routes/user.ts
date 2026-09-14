import apiClient from '@/api/interceptor';
import { PresignedUploadPayload } from '@/types/file';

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
  const allowedFolders = ['PROFILE', 'COURSES', 'ASSIGNMENTS', 'POSTS', 'BADGES', 'ADS', 'GENERAL'];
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
export const uploadImageToS3 = (
  presignedUrl: string,
  fileUri: string,
  mimeType: string,
  onProgress?: (progressPercentage: number) => void,
): Promise<boolean> => {
  return new Promise(async (resolve) => {
    try {
      const response = await fetch(fileUri);
      const blob = await response.blob();

      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable && onProgress) {
          const percentComplete = Math.min((event.loaded / event.total) * 100, 100);
          onProgress(percentComplete);
        }
      });

      xhr.onreadystatechange = () => {
        if (xhr.readyState === 4) {
          if (xhr.status >= 200 && xhr.status < 300) {
            if (onProgress) onProgress(100);
            resolve(true);
          } else {
            resolve(false);
          }
        }
      };

      xhr.onerror = () => resolve(false);
      xhr.onabort = () => resolve(false);

      xhr.open('PUT', presignedUrl);
      xhr.setRequestHeader('Content-Type', mimeType);
      xhr.send(blob);
    } catch (error) {
      resolve(false);
    }
  });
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

export const getProfileRequest = async (identifier: string) => {
  const { data } = await apiClient.get(`/users/profile/${identifier}`);
  return data.data;
};

export const followUserRequest = async (identifier: string) => {
  const { data } = await apiClient.post(`/users/${identifier}/follow`);
  return data.data;
};

export const updateStudyProfileRequest = async (payload: {
  studyCategory?: 'ASPIRANT' | 'STUDENT' | 'OTHERS';
  aspirantSchoolOfChoice?: string;
  aspirantCourseOfChoice?: string;
  jambRegNumber?: string;
  allowAdmissionCheck?: boolean;
  faculty?: string;
  department?: string;
  level?: string;
  allowContentPersonalization?: boolean;
  employmentStatus?: string;
  areaOfInterest?: string;
  learningGoal?: string;
}) => {
  const { data } = await apiClient.patch('/users/study-profile', payload);
  return data;
};

export const deleteAccountRequest = async () => {
  const { data } = await apiClient.delete('/users/account');
  return data;
};
