import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { ArticlesController } from './articles.controller';
import { ArticlesRepository } from './articles.repository';
import { ArticlesService } from './articles.service';
import { CategoriesController } from '../categories/categories.controller';
import { CategoriesRepository } from '../categories/categories.repository';
import { CategoriesService } from '../categories/categories.service';

@Module({
  imports: [PrismaModule],
  controllers: [ArticlesController, CategoriesController],
  providers: [
    ArticlesService,
    ArticlesRepository,
    CategoriesService,
    CategoriesRepository,
  ],
  exports: [],
})
export class ArticlesModule {}
