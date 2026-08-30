import { generateUploadUrl, uploadImageToS3 } from "@/api/routes/user";
import { UseFileUploadOptions } from "@/types/file";
import * as Burnt from "@/utils/toast";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";

export const useFileUpload = (options: UseFileUploadOptions = {}) => {
    const [isUploading, setIsUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [fileUrl, setFileUrl] = useState<string | null>(null);

    const uploadFile = async (fileUri: string, fileName: string, fileExt: string, mimeType: string) => {
        setIsUploading(true);
        setProgress(0);
        try {
            // 1. Get signed URL
            const res = await generateUploadUrl({
                filename: fileName,
                fileExt: fileExt,
                folderPath: options.folderPath || "GENERAL",
            });

            const uploadInfo = res?.data || res;
            const uploadURL = uploadInfo?.uploadURL || uploadInfo?.uploadUrl;

            if (uploadURL) {
                // 2. Upload to S3 with progress tracking
                const success = await uploadImageToS3(uploadURL, fileUri, mimeType, (pct) => {
                    setProgress(pct);
                });

                if (success) {
                    setProgress(100);
                    // The public S3 URL or fileUrl
                    const finalUrl = uploadInfo?.fileUrl || uploadURL.split('?')[0];

                    setFileUrl(finalUrl);
                    options.onSuccess?.(finalUrl);
                    if (options.showSuccessToast !== false) {
                        Burnt.toast({ title: "Success", message: "File uploaded successfully", preset: "done", duration: 3 });
                    }
                    return finalUrl;
                } else {
                    throw new Error("S3 Upload failed");
                }
            } else {
                throw new Error("Failed to get signed URL");
            }
        } catch (error: any) {
            Burnt.toast({ title: "Upload Failed", message: "Failed to upload file", preset: "error", duration: 3 });
            options.onError?.(error);
            return null;
        } finally {
            setIsUploading(false);
        }
    };

    const takePhoto = async (aspect: [number, number] = [4, 3], allowsEditing: boolean = true) => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== "granted") {
            Burnt.toast({ title: "Permission Denied", message: "Permission to access camera is required", preset: "error", duration: 3 });
            return null;
        }

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            allowsEditing,
            ...(allowsEditing && { aspect }),
            quality: 0.7,
        });

        if (!result.canceled) {
            const asset = result.assets[0];
            const fileUri = asset.uri;
            const fileExt = fileUri.split(".").pop() || "jpg";
            const fileName = `CAM_${Date.now()}.${fileExt}`;
            const mimeType = asset.mimeType || `image/${fileExt}`;

            return { fileUri, fileName, fileExt, mimeType };
        }
        return null;
    };

    const pickImage = async (aspect: [number, number] = [1, 1], allowsEditing: boolean = true) => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== "granted") {
            Burnt.toast({ title: "Permission Denied", message: "Permission to access gallery is required", preset: "error", duration: 3 });
            return null;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing,
            ...(allowsEditing && { aspect }),
            quality: 0.7,
        });

        if (!result.canceled) {
            const asset = result.assets[0];
            const fileUri = asset.uri;
            const fileExt = fileUri.split(".").pop() || "jpg";
            const fileName = `IMG_${Date.now()}.${fileExt}`;
            const mimeType = asset.mimeType || `image/${fileExt}`;

            return { fileUri, fileName, fileExt, mimeType };
        }
        return null;
    };

    const pickDocument = async (type: string = "*/*") => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type,
                copyToCacheDirectory: true,
            });

            if (!result.canceled) {
                const asset = result.assets[0];

                if (asset.size && asset.size > 100 * 1024 * 1024) {
                    Burnt.toast({ title: "File too large", message: "File size cannot exceed 100MB", preset: "error", duration: 3 });
                    return null;
                }

                const fileUri = asset.uri;
                const fileName = asset.name || `DOC_${Date.now()}`;
                const fileExt = fileName.split(".").pop() || "pdf";
                const mimeType = asset.mimeType || "application/pdf";

                return { fileUri, fileName, fileExt, mimeType };
            }
        } catch (error: any) {
            Burnt.toast({ title: "Error", message: "Error picking document", preset: "error", duration: 3 });
        }
        return null;
    };

    const pickVideo = async (allowsEditing: boolean = true) => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== "granted") {
            Burnt.toast({ title: "Permission Denied", message: "Permission to access gallery is required", preset: "error", duration: 3 });
            return null;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['videos'],
            allowsEditing,
            quality: 0.7,
        });

        if (!result.canceled) {
            const asset = result.assets[0];

            if (asset.fileSize && asset.fileSize > 100 * 1024 * 1024) {
                Burnt.toast({ title: "File too large", message: "Video size cannot exceed 100MB", preset: "error", duration: 3 });
                return null;
            }

            const fileUri = asset.uri;
            const fileExt = fileUri.split(".").pop() || "mp4";
            const fileName = `VID_${Date.now()}.${fileExt}`;
            const mimeType = asset.mimeType || `video/${fileExt}`;

            return { fileUri, fileName, fileExt, mimeType };
        }
        return null;
    };

    return {
        isUploading,
        progress,
        fileUrl,
        uploadFile,
        pickImage,
        pickVideo,
        takePhoto,
        pickDocument,
    };
};
