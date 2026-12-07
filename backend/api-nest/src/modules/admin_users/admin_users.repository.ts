import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthSingUpDto } from '../auth/dto/authsingup.dto';
import { PrismaService } from '../prisma/prisma.service';
import * as argon from 'argon2';

@Injectable()
export class AdminUserRepository {
  constructor(public prisma: PrismaService) {}

  async create(dto: AuthSingUpDto) {
    
    const password = await argon.hash(dto.password);
    if(dto.role?.includes("admin"))
      throw new UnauthorizedException('Dont can create user role admin');
    
    return this.prisma.adminUser.create({
      data: {
        name: dto.nome,
        password,
        role: dto.role ?? 'user',
        email: dto.email,
      },
    });
  }

  hasActiveAdmin() {
    return this.prisma.adminUser.findFirst({
      where: {
        role: { in: ['admin', 'administrador'] },
        active: true,
      },
      select: { id: true },
    });
  }

  async createBootstrapAdmin(dto: {
    email: string;
    password: string;
    name: string;
  }) {
    const password = await argon.hash(dto.password);

    return this.prisma.adminUser.create({
      data: {
        email: dto.email,
        name: dto.name,
        password,
        role: 'admin',
        active: true,
      },
    });
  }

  async createFromGoogle(data: {
    email: string;
    name?: string | null;
    googleId: string;
  }) {
    return this.prisma.adminUser.create({
      data: {
        email: data.email,
        name: data.name ?? null,
        role: 'user',
        google_id: data.googleId,
      },
    });
  }

  findByEmail(email: string) {
    return this.prisma.adminUser.findUnique({ where: { email } });
  }

  findById(id: string) {
    return this.prisma.adminUser.findUnique({ where: { id } });
  }

  findByGoogleId(googleId: string) {
    return this.prisma.adminUser.findUnique({ where: { google_id: googleId } });
  }

  linkGoogle(id: string, googleId: string) {
    return this.prisma.adminUser.update({
      where: { id },
      data: { google_id: googleId },
    });
  }

  listUsers() {
    return this.prisma.adminUser.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        active: true,
        created_at: true,
      },
      orderBy: { created_at: 'desc' },
    });
  }

  async updatePassword(id: string, newPassword: string): Promise<void> {
    const user = await this.prisma.adminUser.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const password = await argon.hash(newPassword);
    await this.prisma.adminUser.update({
      where: { id },
      data: { password },
    });
  }

  async updateRole(id: string, role: string): Promise<void> {
    const user = await this.prisma.adminUser.findUnique({
      where: { id },
      select: { id: true, role: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.role === 'admin' || user.role === 'administrador') {
      throw new ForbiddenException('The administrator role cannot be changed');
    }

    await this.prisma.adminUser.update({
      where: { id },
      data: { role },
    });
  }
}
