import { ForbiddenException, Injectable } from '@nestjs/common';
import { AdminUserRepository } from './admin_users.repository';

@Injectable()
export class AdminUsersService {
  constructor(private readonly adminUserRepository: AdminUserRepository) {}

  listUsers() {
    return this.adminUserRepository.listUsers();
  }

  async updatePassword(
    id: string,
    newPassword: string,
    currentUserId: string,
  ): Promise<void> {
    if (id === currentUserId) {
      throw new ForbiddenException(
        'Use the email confirmation code to reset your own password.',
      );
    }

    await this.adminUserRepository.updatePassword(id, newPassword);
  }

  async updateRole(
    id: string,
    role: string,
    currentUserId: string,
  ): Promise<void> {
    if (id === currentUserId) {
      throw new ForbiddenException(
        'You cannot change your own administrator role.',
      );
    }

    await this.adminUserRepository.updateRole(id, role);
  }
}
