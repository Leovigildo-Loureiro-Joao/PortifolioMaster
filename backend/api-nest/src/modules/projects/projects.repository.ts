import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';

@Injectable()
export class ProjectsRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateProjectDto, imageUrl: string | null, videoUrl: string | null) {
    return this.prisma.project.create({
      data: {
        nome: dto.nome,
        mini_desc: dto.mini_desc,
        type: dto.type,
        desc: dto.desc,
        obje: dto.obje,
        lance: dto.lance,
        abertura: dto.abertura,
        tecno: dto.tecno,
        img: imageUrl,
        url: videoUrl,
        link: dto.link,
      },
    });
  }

  findAll() {
    return this.prisma.project.findMany();
  }

  async findOne(id: string) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.project.delete({ where: { id } });
  }
}