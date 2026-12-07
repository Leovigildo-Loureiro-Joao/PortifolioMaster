import { Prisma } from "../../../generated/prisma/client";
import { PrismaService } from '../prisma/prisma.service';
import { CreateGalleryPhotoDto } from './dto/create-gallery-photo.dto';
import { UpdateGalleryPhotoDto } from './dto/update-gallery-photo.dto';
export declare class GalleryRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private handleUnique;
    create(dto: CreateGalleryPhotoDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        slot: number;
        image_url: string;
        position: string | null;
    }>;
    findAll(): Prisma.PrismaPromise<{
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
