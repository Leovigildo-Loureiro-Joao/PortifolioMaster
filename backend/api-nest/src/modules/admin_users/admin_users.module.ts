import { Module } from '@nestjs/common';
import { AdminUserRepository } from './admin_users.repository';
import { PrismaModule } from '../prisma/prisma.module';
import { AdminUsersController } from './admin_users.controller';
import { AdminUsersService } from './admin_users.service';

@Module({
  imports: [PrismaModule],
  controllers: [AdminUsersController],
  providers: [AdminUserRepository, AdminUsersService],
  exports: [AdminUserRepository],
})
export class AdminUserModule {}