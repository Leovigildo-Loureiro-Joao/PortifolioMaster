import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCareerHistoryDto } from './dto/create-career-history.dto';
import { UpdateCareerHistoryDto } from './dto/update-career-history.dto';

@Injectable()
export class CareerHistoryRepository {
  constructor(public prisma: PrismaService) {}

  public async create(createCareerHistoryDto: CreateCareerHistoryDto) {
    try {
      return await this.prisma.careerHistory.create({
        data: { ...createCareerHistoryDto },
      });
    } catch (error) {
      throw new BadRequestException('Verify your body');
    }
  }

  public async findAll() {
    return this.prisma.careerHistory.findMany({
      orderBy: { created_at: 'desc' },
    });
  }

  public async findOne(id: string) {
    const careerHistory = await this.prisma.careerHistory.findUnique({
      where: { id },
    });

    if (!careerHistory) {
      throw new NotFoundException('Career history not found');
    }

    return careerHistory;
  }

  public async update(id: string, updateCareerHistoryDto: UpdateCareerHistoryDto) {
    try {
      return await this.prisma.careerHistory.update({
        where: { id },
        data: { ...updateCareerHistoryDto },
      });
    } catch (error) {
      throw new BadRequestException('Verify your body or Id in URL');
    }
  }

  public async remove(id: string) {
    try {
      return await this.prisma.careerHistory.delete({ where: { id } });
    } catch (error) {
      throw new NotFoundException('Career history not found');
    }
  }
}
