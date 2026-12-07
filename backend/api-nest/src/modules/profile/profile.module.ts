import { Module } from '@nestjs/common';
import { ProfilesController } from './profile.controller';
import { ProfilesService } from './profile.service';
import { ProfilesRepository } from './profile.repository';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ProfilesController],
  providers: [ProfilesService,ProfilesRepository],
  exports: []
})
export class ProfileModule {}