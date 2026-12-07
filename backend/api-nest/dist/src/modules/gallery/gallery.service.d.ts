import { CreateGalleryPhotoDto } from './dto/create-gallery-photo.dto';
import { UpdateGalleryPhotoDto } from './dto/update-gallery-photo.dto';
import { GalleryRepository } from './gallery.repository';
export declare class GalleryService {
    private readonly repository;
    constructor(repository: GalleryRepository);
    create(dto: CreateGalleryPhotoDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        slot: number;
        image_url: string;
        position: string | null;
    }>;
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
