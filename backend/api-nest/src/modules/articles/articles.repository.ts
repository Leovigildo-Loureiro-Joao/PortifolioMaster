import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@Injectable()
export class ArticlesRepository {
  constructor(public prisma: PrismaService) {}

  public async create(createArticleDto: CreateArticleDto) {
    try {
      return await this.prisma.post.create({
        data: {
          ...createArticleDto,
          published_at: createArticleDto.published_at
            ? new Date(createArticleDto.published_at)
            : undefined,
        },
        include: { category: true },
      });
    } catch (error) {
      throw new BadRequestException('Verify your body');
    }
  }

  public async findAll() {
    return this.prisma.post.findMany({
      include: { category: true },
      orderBy: { created_at: 'desc' },
    });
  }

  public async findOne(id: string) {
    const article = await this.prisma.post.findUnique({
      where: { id },
      include: { category: true },
    });

    if (!article) {
      throw new NotFoundException('Article not found');
    }

    return article;
  }

  public async update(id: string, updateArticleDto: UpdateArticleDto) {
    try {
      return await this.prisma.post.update({
        where: { id },
        data: {
          ...updateArticleDto,
          published_at: updateArticleDto.published_at
            ? new Date(updateArticleDto.published_at)
            : undefined,
        },
        include: { category: true },
      });
    } catch (error) {
      throw new BadRequestException('Verify your body or Id in URL');
    }
  }

  public async remove(id: string) {
    try {
      return await this.prisma.post.delete({ where: { id } });
    } catch (error) {
      throw new NotFoundException('Article not found');
    }
  }
}
