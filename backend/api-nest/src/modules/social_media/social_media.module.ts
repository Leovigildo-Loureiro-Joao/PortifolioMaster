import { Module } from '@nestjs/common';
import { SocialMediasController } from './social_media.controller';
import { SocialMediasService } from './social_media.service';
import { SocialMediasRepository } from './social_media.repository';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [SocialMediasController],
  providers: [SocialMediasService,SocialMediasRepository],
  exports: []
})
export class SocialMediaModule {

}