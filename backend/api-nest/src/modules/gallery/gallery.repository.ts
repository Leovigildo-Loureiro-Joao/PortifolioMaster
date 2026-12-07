import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGalleryPhotoDto } from './dto/create-gallery-photo.dto';
import { UpdateGalleryPhotoDto } from './dto/update-gallery-photo.dto';

@Injectable()
export class GalleryRepository {
  constructor(private readonly prisma: PrismaService) {}

  private handleUnique(error: unknown): never {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new ConflictException('Gallery slot already in use');
    }
    throw error;
  }

  async create(dto: CreateGalleryPhotoDto) {
    try {
      return await this.prisma.galleryPhoto.create({ data: dto });
    } catch (error) {
      this.handleUnique(error);
    }
  }

  findAll() {
    return this.prisma.galleryPhoto.findMany({ orderBy: { slot: 'asc' } });
  }

  async findOne(id: string) {
    const photo = await this.prisma.galleryPhoto.findUnique({ where: { id } });
    if (!photo) throw new NotFoundException('Gallery photo not found');
    return photo;
  }

  async update(id: string, dto: UpdateGalleryPhotoDto) {
    await this.findOne(id);
    try {
      return await this.prisma.galleryPhoto.update({ where: { id }, data: dto });
    } catch (error) {
      this.handleUnique(error);
    }
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.galleryPhoto.delete({ where: { id } });
  }
}
