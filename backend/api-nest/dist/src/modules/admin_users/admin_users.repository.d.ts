import { CreateAdminDto } from '../auth/dto/create-admin.dto';
import { AuthSingUpDto } from '../auth/dto/authsingup.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class AdminUserRepository {
    prisma: PrismaService;
    constructor(prisma: PrismaService);
    create(dto: AuthSingUpDto): Promise<{
        id: string;
        name: string | null;
        created_at: Date;
        updated_at: Date;
        role: string;
        email: string;
        password: string | null;
        google_id: string | null;
        active: boolean;
    }>;
    existingAdmin(): Promise<boolean>;
    createFirstAdmin(dto: CreateAdminDto): Promise<{
        id: string;
        name: string | null;
        created_at: Date;
        updated_at: Date;
        role: string;
        email: string;
        password: string | null;
        google_id: string | null;
        active: boolean;
    }>;
    createFromGoogle(data: {
        email: string;
        name?: string | null;
        googleId: string;
    }): Promise<{
        id: string;
        name: string | null;
        created_at: Date;
        updated_at: Date;
        role: string;
        email: string;
        password: string | null;
        google_id: string | null;
        active: boolean;
    }>;
    findByEmail(email: string): import("../../../generated/prisma/models").Prisma__AdminUserClient<{
        id: string;
        name: string | null;
        created_at: Date;
        updated_at: Date;
        role: string;
        email: string;
        password: string | null;
        google_id: string | null;
        active: boolean;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
    findById(id: string): import("../../../generated/prisma/models").Prisma__AdminUserClient<{
        id: string;
        name: string | null;
        created_at: Date;
        updated_at: Date;
        role: string;
        email: string;
        password: string | null;
        google_id: string | null;
        active: boolean;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
    findByGoogleId(googleId: string): import("../../../generated/prisma/models").Prisma__AdminUserClient<{
        id: string;
        name: string | null;
        created_at: Date;
        updated_at: Date;
        role: string;
        email: string;
        password: string | null;
        google_id: string | null;
        active: boolean;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
    linkGoogle(id: string, googleId: string): import("../../../generated/prisma/models").Prisma__AdminUserClient<{
        id: string;
        name: string | null;
        created_at: Date;
        updated_at: Date;
        role: string;
        email: string;
        password: string | null;
        google_id: string | null;
        active: boolean;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
    listUsers(): import("../../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        name: string | null;
        created_at: Date;
        role: string;
        email: string;
        active: boolean;
    }[]>;
    updatePassword(id: string, newPassword: string): Promise<void>;
    updateRole(id: string, role: string): Promise<void>;
}
