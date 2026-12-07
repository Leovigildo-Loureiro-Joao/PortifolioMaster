import type { Request } from 'express';
import { UploadsService } from './uploads.service';
export declare class UploadsController {
    private readonly service;
    constructor(service: UploadsService);
    uploadArticleCover(file: Express.Multer.File, request: Request): Promise<{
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
    uploadNewsCover(file: Express.Multer.File, request: Request): Promise<{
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
    uploadEpisodeCover(file: Express.Multer.File, request: Request): Promise<{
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
    uploadProfilePhoto(file: Express.Multer.File, request: Request): Promise<{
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
    uploadAgendaImage(file: Express.Multer.File, request: Request): Promise<{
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
