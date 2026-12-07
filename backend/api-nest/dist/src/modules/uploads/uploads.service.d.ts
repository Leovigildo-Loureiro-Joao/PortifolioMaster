import { Request } from 'express';
export declare class UploadsService {
    buildResponse(file: Express.Multer.File, folder: string, request: Request): Promise<{
        filename: string;
        original_name: string;
        mimetype: string;
        size: number;
        path: string;
        url: string;
        storage: "cloudinary";
    } | {
        filename: string;
        original_name: string;
        mimetype: string;
        size: number;
        path: string;
        url: string;
        storage: "local";
    }>;
}
