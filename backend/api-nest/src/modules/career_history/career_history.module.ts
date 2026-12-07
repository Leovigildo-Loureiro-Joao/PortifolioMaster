import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { CareerHistoryController } from './career_history.controller';
import { CareerHistoryRepository } from './career_history.repository';
import { CareerHistoryService } from './career_history.service';

@Module({
  imports: [PrismaModule],
  controllers: [CareerHistoryController],
  providers: [CareerHistoryService, CareerHistoryRepository],
  exports: [],
})
export class CareerHistoryModule {}
