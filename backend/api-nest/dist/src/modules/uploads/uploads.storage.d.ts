import { type StorageEngine } from 'multer';
export declare const MAX_UPLOAD_SIZE: number;
export declare function createImageUploadOptions(folder: string): {
    storage: StorageEngine;
    limits: {
        fileSize: number;
    };
    fileFilter: (_request: unknown, file: Express.Multer.File, callback: (error: Error | null, acceptFile: boolean) => void) => void;
};
