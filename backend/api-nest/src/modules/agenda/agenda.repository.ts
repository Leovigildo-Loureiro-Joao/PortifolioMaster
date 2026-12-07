import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAgendaDto } from './dto/create-agenda.dto';
import { UpdateAgendaDto } from './dto/update-agenda.dto';

@Injectable()
export class AgendaRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateAgendaDto) {
    return this.prisma.agenda.create({
      data: {
        ...dto,
        data: new Date(dto.data),
      },
    });
  }

  findAll() {
    return this.prisma.agenda.findMany({
      orderBy: { data: 'asc' },
    });
  }

  async findOne(id: string) {
    const agenda = await this.prisma.agenda.findUnique({ where: { id } });

    if (!agenda) {
      throw new NotFoundException('Agenda event not found');
    }

    return agenda;
  }

  async update(id: string, dto: UpdateAgendaDto) {
    await this.findOne(id);

    return this.prisma.agenda.update({
      where: { id },
      data: {
        ...dto,
        data: dto.data === undefined ? undefined : new Date(dto.data),
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.agenda.delete({ where: { id } });
  }
}
