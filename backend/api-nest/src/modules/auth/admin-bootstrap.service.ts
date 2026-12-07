import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AdminUserRepository } from '../admin_users/admin_users.repository';

@Injectable()
export class AdminBootstrapService implements OnApplicationBootstrap {
  constructor(
    private readonly config: ConfigService,
    private readonly adminUserRepository: AdminUserRepository,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (await this.adminUserRepository.hasActiveAdmin()) {
      return;
    }

    const email = this.config.get<string>('BOOTSTRAP_ADMIN_EMAIL')?.trim();
    const password = this.config.get<string>('BOOTSTRAP_ADMIN_PASSWORD');
    const name = this.config.get<string>('BOOTSTRAP_ADMIN_NAME')?.trim();

    if (!email || !password?.trim() || !name) {
      throw new Error(
        'No active administrator exists. Configure BOOTSTRAP_ADMIN_EMAIL, BOOTSTRAP_ADMIN_PASSWORD, and BOOTSTRAP_ADMIN_NAME.',
      );
    }

    if (await this.adminUserRepository.findByEmail(email)) {
      throw new Error(
        'The bootstrap administrator email is already assigned to an inactive or non-administrator account. Resolve the account before restarting the API.',
      );
    }

    await this.adminUserRepository.createBootstrapAdmin({
      email,
      password,
      name,
    });
  }
}
