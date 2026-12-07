import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { NewsController } from './news.controller';
import { NewsRepository } from './news.repository';
import { NewsService } from './news.service';

@Module({
  imports: [PrismaModule],
  controllers: [NewsController],
  providers: [NewsService, NewsRepository],
  exports: [],
})
export class NewsModule {}
