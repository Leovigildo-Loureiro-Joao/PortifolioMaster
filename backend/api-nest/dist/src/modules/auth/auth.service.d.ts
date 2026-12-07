import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AuthSingInDto, AuthSingUpDto, CompletePasswordResetDto, CreateAdminDto, LinkGoogleDto, RequestPasswordResetDto } from './dto';
import { GoogleService } from './google.service';
import { AdminUserRepository } from '../admin_users/admin_users.repository';
import { SavedTokensService } from './saved.service';
export declare class AuthService {
    private config;
    private jwtService;
    private googleService;
    private savedTokenService;
    private adminUserRepository;
    constructor(config: ConfigService, jwtService: JwtService, googleService: GoogleService, savedTokenService: SavedTokensService, adminUserRepository: AdminUserRepository);
    createInitialAdmin(dto: CreateAdminDto): Promise<{
        message: string;
    }>;
    exitsAdmin(): Promise<boolean>;
    sing_up(dto: AuthSingUpDto): Promise<{
        message: string;
    }>;
    sing_in(dto: AuthSingInDto): Promise<{
        token: string;
        refresh_token: string;
        user: {
            id: string;
            email: string;
            name: string | null;
            role: string;
            google_id: string | null;
        };
    }>;
    refreshSing(authorization?: string, refreshToken?: string): Promise<{
        token: string;
        refresh_token: string;
        user: {
            id: string;
            email: string;
            name: string | null;
            role: string;
            google_id: string | null;
        };
    }>;
    googleLogin(idToken: string): Promise<{
        token: string;
        refresh_token: string;
        user: {
            id: string;
            email: string;
            name: string | null;
            role: string;
            google_id: string | null;
        };
    }>;
    linkGoogle(dto: LinkGoogleDto, userId?: string): Promise<{
        message: string;
    }>;
    sendTestEmail(email: string): Promise<{
        messageId: any;
    }>;
    sendEmail({ recipient, link, name }: {
        recipient: string;
        link: string;
        name?: string;
    }): Promise<{
        messageId: any;
    }>;
    confirmEmail(token: string): Promise<{
        message: string;
    }>;
    requestPasswordReset(dto: RequestPasswordResetDto): Promise<{
        message: string;
    }>;
    completePasswordReset(dto: CompletePasswordResetDto): Promise<{
        message: string;
    }>;
    private issueTokens;
    private get accessSecret();
    private get refreshSecret();
}
