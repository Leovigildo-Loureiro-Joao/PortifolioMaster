export type CloudinaryConfig = {
    cloudName: string;
    apiKey: string;
    apiSecret: string;
    folder: string;
};
export type CloudinaryUploadResult = {
    public_id: string;
    secure_url: string;
    bytes: number;
    format: string;
};
export declare function getCloudinaryConfig(): CloudinaryConfig | null;
export declare const isCloudinaryEnabled: () => boolean;
export declare function uploadToCloudinary(config: CloudinaryConfig, file: Express.Multer.File, subfolder: string): Promise<CloudinaryUploadResult>;
