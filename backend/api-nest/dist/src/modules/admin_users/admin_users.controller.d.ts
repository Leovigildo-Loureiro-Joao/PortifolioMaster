import { UpdateUserPasswordDto } from './dto/update-user-password.dto';
import { UpdateUserRoleDto } from './dto/update-user-role.dto';
import { AdminUserRepository } from './admin_users.repository';
export declare class AdminUsersController {
    private readonly adminUserRepository;
    constructor(adminUserRepository: AdminUserRepository);
    listUsers(): import("../../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        name: string | null;
        created_at: Date;
        role: string;
        email: string;
        active: boolean;
    }[]>;
    updatePassword(id: string, dto: UpdateUserPasswordDto, currentUser: {
        id: string;
    }): Promise<{
        message: string;
    }>;
    updateRole(id: string, dto: UpdateUserRoleDto, currentUser: {
        id: string;
    }): Promise<{
        message: string;
    }>;
}
