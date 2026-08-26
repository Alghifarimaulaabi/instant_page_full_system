// lib/cloudinary.ts
// Re-export storage functions for backward-compatibility with existing code.

export {
  uploadFile,
  deleteFile,
  uploadToCloudinary,
  deleteFromCloudinary,
  uploadToMinio,
  deleteFromMinio,
  uploadToLocal,
  deleteFromLocal,
  getStorageProvider,
  isServerlessEnvironment,
} from "./storage";
export type { StorageProvider, StorageUploadResult } from "./storage";
