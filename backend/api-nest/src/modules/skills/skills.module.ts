import { PrismaModule } from "../prisma/prisma.module";
import { SkillsController } from "./skills.controller";
import { Module } from '@nestjs/common';
import { SkillsService } from "./skills.service";
import { SkillsRepository } from "./skills.repository";

@Module({
  imports: [PrismaModule],
  controllers: [SkillsController],
  providers: [
    SkillsService,
    SkillsRepository,
  ],
  exports: [],
})
export class SkillsModule {}