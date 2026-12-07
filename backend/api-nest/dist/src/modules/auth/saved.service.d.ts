import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
export declare class SavedTokensService {
    private prisma;
    private config;
    constructor(prisma: PrismaService, config: ConfigService);
    create(userId: string, purpose: 'EMAIL_CONFIRMATION' | 'PASSWORD_RESET'): Promise<string>;
    createPasswordResetCode(userId: string): Promise<string>;
    resetPasswordWithCode(userId: string, code: string, passwordHash: string): Promise<void>;
    verifyEmailConfirmationCreateAccount(token: string): Promise<{
        message: string;
    }>;
}
