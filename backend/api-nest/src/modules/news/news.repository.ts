import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NewsRepository {
  constructor(public prisma: PrismaService) {}

  public async create(createNewsDto: CreateNewsDto) {
    try {
      return await this.prisma.news.create({
        data: {
          ...createNewsDto,
          published_at: createNewsDto.published_at
            ? new Date(createNewsDto.published_at)
            : undefined,
        },
      });
    } catch (error) {
      throw new BadRequestException('Verify your body');
    }
  }

  public async findAll() {
    return this.prisma.news.findMany({
      orderBy: { created_at: 'desc' },
    });
  }

  public async findOne(id: string) {
    const news = await this.prisma.news.findUnique({ where: { id } });

    if (!news) {
      throw new NotFoundException('News not found');
    }

    return news;
  }

  public async update(id: string, updateNewsDto: UpdateNewsDto) {
    try {
      return await this.prisma.news.update({
        where: { id },
        data: {
          ...updateNewsDto,
          published_at: updateNewsDto.published_at
            ? new Date(updateNewsDto.published_at)
            : undefined,
        },
      });
    } catch (error) {
      throw new BadRequestException('Verify your body or Id in URL');
    }
  }

  public async remove(id: string) {
    try {
      return await this.prisma.news.delete({ where: { id } });
    } catch (error) {
      throw new NotFoundException('News not found');
    }
  }
}
