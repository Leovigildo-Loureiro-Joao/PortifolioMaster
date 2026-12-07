import { ConfigService } from '@nestjs/config';
import { AdminUserRepository } from '../admin_users/admin_users.repository';
import { AdminBootstrapService } from './admin-bootstrap.service';

describe('AdminBootstrapService', () => {
  let config: jest.Mocked<Pick<ConfigService, 'get'>>;
  let adminUserRepository: jest.Mocked<
    Pick<
      AdminUserRepository,
      'hasActiveAdmin' | 'findByEmail' | 'createBootstrapAdmin'
    >
  >;
  let service: AdminBootstrapService;

  beforeEach(() => {
    config = {
      get: jest.fn((key: string) => {
        const values: Record<string, string> = {
          BOOTSTRAP_ADMIN_EMAIL: 'admin@example.com',
          BOOTSTRAP_ADMIN_PASSWORD: 'strong-password',
          BOOTSTRAP_ADMIN_NAME: 'Initial Admin',
        };
        return values[key] as never;
      }),
    };
    adminUserRepository = {
      hasActiveAdmin: jest.fn().mockResolvedValue(null),
      findByEmail: jest.fn().mockResolvedValue(null),
      createBootstrapAdmin: jest.fn().mockResolvedValue({}),
    };
    service = new AdminBootstrapService(
      config as ConfigService,
      adminUserRepository as AdminUserRepository,
    );
  });

  it('creates an active administrator from environment configuration when none exists', async () => {
    await service.onApplicationBootstrap();

    expect(adminUserRepository.createBootstrapAdmin).toHaveBeenCalledWith({
      email: 'admin@example.com',
      password: 'strong-password',
      name: 'Initial Admin',
    });
  });

  it('does not require bootstrap credentials when an active administrator exists', async () => {
    adminUserRepository.hasActiveAdmin.mockResolvedValue({ id: 'existing-id' });

    await service.onApplicationBootstrap();

    expect(config.get).not.toHaveBeenCalled();
    expect(adminUserRepository.createBootstrapAdmin).not.toHaveBeenCalled();
  });

  it('fails startup if no active administrator exists and configuration is missing', async () => {
    config.get.mockReturnValue(undefined as never);

    await expect(service.onApplicationBootstrap()).rejects.toThrow(
      'No active administrator exists',
    );
    expect(adminUserRepository.createBootstrapAdmin).not.toHaveBeenCalled();
  });

  it('does not reactivate or overwrite an existing account using the bootstrap email', async () => {
    adminUserRepository.findByEmail.mockResolvedValue({ id: 'inactive-id' } as never);

    await expect(service.onApplicationBootstrap()).rejects.toThrow(
      'already assigned to an inactive or non-administrator account',
    );
    expect(adminUserRepository.createBootstrapAdmin).not.toHaveBeenCalled();
  });
});
