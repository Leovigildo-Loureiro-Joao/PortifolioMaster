import {
  Controller,
  Post,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import type { Request } from 'express';
import { ContentWriteGuards, JWTGuards, UsersGuards } from 'src/common/guard';
import { UploadsService } from './uploads.service';
import { createImageUploadOptions } from './uploads.storage';

const fileBodySchema = {
  schema: {
    type: 'object',
    properties: {
      file: {
        type: 'string',
        format: 'binary',
      },
    },
  },
};

@ApiTags('Uploads')
@ApiBearerAuth('JWT_AUTH')
@UseGuards(JWTGuards, UsersGuards, ContentWriteGuards)
@Controller('uploads')
export class UploadsController {
  constructor(private readonly service: UploadsService) {}

  @Post('articles')
  @ApiOperation({ summary: 'Upload an article cover image' })
  @ApiConsumes('multipart/form-data')
  @ApiBody(fileBodySchema)
  @UseInterceptors(FileInterceptor('file', createImageUploadOptions('articles')))
  uploadArticleCover(
    @UploadedFile() file: Express.Multer.File,
    @Req() request: Request,
  ) {
    return this.service.buildResponse(file, 'articles', request);
  }

  @Post('news')
  @ApiOperation({ summary: 'Upload a news cover image' })
  @ApiConsumes('multipart/form-data')
  @ApiBody(fileBodySchema)
  @UseInterceptors(FileInterceptor('file', createImageUploadOptions('news')))
  uploadNewsCover(
    @UploadedFile() file: Express.Multer.File,
    @Req() request: Request,
  ) {
    return this.service.buildResponse(file, 'news', request);
  }

  @Post('episodes')
  @ApiOperation({ summary: 'Upload an episode/podcast cover image' })
  @ApiConsumes('multipart/form-data')
  @ApiBody(fileBodySchema)
  @UseInterceptors(FileInterceptor('file', createImageUploadOptions('episodes')))
  uploadEpisodeCover(
    @UploadedFile() file: Express.Multer.File,
    @Req() request: Request,
  ) {
    return this.service.buildResponse(file, 'episodes', request);
  }

  @Post('profile')
  @ApiOperation({
    summary: 'Upload a profile photo (Hero and scroll gallery)',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody(fileBodySchema)
  @UseInterceptors(FileInterceptor('file', createImageUploadOptions('profile')))
  uploadProfilePhoto(
    @UploadedFile() file: Express.Multer.File,
    @Req() request: Request,
  ) {
    return this.service.buildResponse(file, 'profile', request);
  }

  @Post('agenda')
  @ApiOperation({ summary: 'Upload an agenda event image' })
  @ApiConsumes('multipart/form-data')
  @ApiBody(fileBodySchema)
  @UseInterceptors(FileInterceptor('file', createImageUploadOptions('agenda')))
  uploadAgendaImage(
    @UploadedFile() file: Express.Multer.File,
    @Req() request: Request,
  ) {
    return this.service.buildResponse(file, 'agenda', request);
  }
}
