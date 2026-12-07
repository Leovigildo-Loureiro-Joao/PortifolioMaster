import { BadRequestException, Injectable } from '@nestjs/common';
import { Request } from 'express';
import { UploadsService } from '../uploads/uploads.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { ProjectsRepository } from './projects.repository';

@Injectable()
export class ProjectsService {
  constructor(
    private readonly repository: ProjectsRepository,
    private readonly uploads: UploadsService,
  ) {}

  async create(
    dto: CreateProjectDto,
    image: Express.Multer.File | undefined,
    video: Express.Multer.File | undefined,
    request: Request,
  ) {
    if (image && !image.mimetype.startsWith('image/')) {
      throw new BadRequestException('The img field must contain an image');
    }
    if (video && !video.mimetype.startsWith('video/')) {
      throw new BadRequestException('The url field must contain a video');
    }

    const imageUrl = image
      ? (await this.uploads.buildResponse(image, 'projects', request)).url
      : null;
    const videoUrl = video
      ? (await this.uploads.buildResponse(video, 'projects', request)).url
      : null;

    return this.repository.create(dto, imageUrl, videoUrl);
  }

  findAll() {
    return this.repository.findAll();
  }

  findOne(id: string) {
    return this.repository.findOne(id);
  }

  remove(id: string) {
    return this.repository.remove(id);
  }
}