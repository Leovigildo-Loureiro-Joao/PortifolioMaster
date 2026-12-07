import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';

@Injectable()
export class SkillsRepository {
  constructor(public prisma: PrismaService) {}

  public async create(createDto: CreateSkillDto) {
    try {
      return await this.prisma.skills.create({
        data: { ...createDto },
      });
    } catch (error) {
      throw new BadRequestException('Verify your body');
    }
  }

  public async findAll() {
    return this.prisma.skills.findMany({
      orderBy: { created_at: 'asc' },
    });
  }

  public async findOne(id: string) {
    const category = await this.prisma.skills.findUnique({
      where: { id }
    });

    if (!category) {
      throw new NotFoundException('Skill not found');
    }

    return category;
  }

  public async update(id: string, updateDto: UpdateSkillDto) {
    try {
      return await this.prisma.skills.update({
        where: { id },
        data: { ...updateDto },
      });
    } catch (error) {
      throw new BadRequestException('Verify your body or Id in URL');
    }
  }

  public async remove(id: string) {
    try {
      return await this.prisma.skills.delete({ where: { id } });
    } catch (error) {
      throw new NotFoundException('Skill not found');
    }
  }
}
