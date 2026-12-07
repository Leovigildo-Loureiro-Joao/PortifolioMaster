import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';

@Injectable()
export class EpisodesRepository {
  constructor(public prisma: PrismaService) {}

  public async create(createEpisodeDto: CreateEpisodeDto) {
    try {
      return await this.prisma.episode.create({
        data: {
          ...createEpisodeDto,
          published_at: createEpisodeDto.published_at
            ? new Date(createEpisodeDto.published_at)
            : undefined,
        },
      });
    } catch (error) {
      throw new BadRequestException('Verify your body');
    }
  }

  public async findAll() {
    return this.prisma.episode.findMany({
      orderBy: { created_at: 'desc' },
    });
  }

  public async findOne(id: string) {
    const episode = await this.prisma.episode.findUnique({ where: { id } });

    if (!episode) {
      throw new NotFoundException('Episode not found');
    }

    return episode;
  }

  public async update(id: string, updateEpisodeDto: UpdateEpisodeDto) {
    try {
      return await this.prisma.episode.update({
        where: { id },
        data: {
          ...updateEpisodeDto,
          published_at: updateEpisodeDto.published_at
            ? new Date(updateEpisodeDto.published_at)
            : undefined,
        },
      });
    } catch (error) {
      throw new BadRequestException('Verify your body or Id in URL');
    }
  }

  public async remove(id: string) {
    try {
      return await this.prisma.episode.delete({ where: { id } });
    } catch (error) {
      throw new NotFoundException('Episode not found');
    }
  }
}
