import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from '../categories/dto/create-category.dto';
import { UpdateCategoryDto } from '../categories/dto/update-category.dto';

@Injectable()
export class CategoriesRepository {
  constructor(public prisma: PrismaService) {}

  public async create(createCategoryDto: CreateCategoryDto) {
    try {
      return await this.prisma.category.create({
        data: { ...createCategoryDto },
      });
    } catch (error) {
      throw new BadRequestException('Verify your body');
    }
  }

  public async findAll() {
    return this.prisma.category.findMany({
      include: { articles: true },
      orderBy: { created_at: 'desc' },
    });
  }

  public async findOne(id: string) {
    const category = await this.prisma.category.findUnique({
      where: { id },
      include: { articles: true },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  public async update(id: string, updateCategoryDto: UpdateCategoryDto) {
    try {
      return await this.prisma.category.update({
        where: { id },
        data: { ...updateCategoryDto },
      });
    } catch (error) {
      throw new BadRequestException('Verify your body or Id in URL');
    }
  }

  public async remove(id: string) {
    try {
      return await this.prisma.category.delete({ where: { id } });
    } catch (error) {
      throw new NotFoundException('Category not found');
    }
  }
}
