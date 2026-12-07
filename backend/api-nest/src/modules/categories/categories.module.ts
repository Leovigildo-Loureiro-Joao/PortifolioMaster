import { PrismaModule } from "../prisma/prisma.module";
import { CategoriesController } from "./categories.controller";
import { Module } from '@nestjs/common';
import { CategoriesService } from "./categories.service";
import { CategoriesRepository } from "./categories.repository";

@Module({
  imports: [PrismaModule],
  controllers: [CategoriesController],
  providers: [
    CategoriesService,
    CategoriesRepository,
  ],
  exports: [],
})
export class CategoriesModule {}