import { CreateGalleryPhotoDto } from './dto/create-gallery-photo.dto';
import { UpdateGalleryPhotoDto } from './dto/update-gallery-photo.dto';
import { GalleryService } from './gallery.service';
export declare class GalleryController {
    private readonly service;
    constructor(service: GalleryService);
    findAll(): import("../../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        slot: number;
        image_url: string;
        position: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        slot: number;
        image_url: string;
        position: string | null;
    }>;
    create(dto: CreateGalleryPhotoDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        slot: number;
        image_url: string;
        position: string | null;
    }>;
    update(id: string, dto: UpdateGalleryPhotoDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        slot: number;
        image_url: string;
        position: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        slot: number;
        image_url: string;
        position: string | null;
    }>;
}
