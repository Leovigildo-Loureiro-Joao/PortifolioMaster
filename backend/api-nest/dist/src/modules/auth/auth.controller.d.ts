import { AuthService } from './auth.service';
import { AuthSingInDto, AuthSingUpDto, CompletePasswordResetDto, ConfirmEmailDto, CreateAdminDto, GoogleLoginDto, LinkGoogleDto, RequestPasswordResetDto, RefreshTokenDto } from './dto';
export declare class AuthController {
    private authservice;
    constructor(authservice: AuthService);
    singin(dto: AuthSingInDto): Promise<{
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
    createInitialAdmin(dto: CreateAdminDto): Promise<{
        message: string;
    }>;
    refresh(authorization: string | undefined, body: RefreshTokenDto): Promise<{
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
    singupCliente(dto: AuthSingUpDto): Promise<{
        message: string;
    }>;
    confirmEmail(dto: ConfirmEmailDto): Promise<{
        message: string;
    }>;
    requestPasswordReset(dto: RequestPasswordResetDto): Promise<{
        message: string;
    }>;
    completePasswordReset(dto: CompletePasswordResetDto): Promise<{
        message: string;
    }>;
    google(dto: GoogleLoginDto): Promise<{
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
    test(email: string): Promise<{
        messageId: any;
    }>;
    linkGoogle(dto: LinkGoogleDto, user: {
        id: string;
    }): Promise<{
        message: string;
    }>;
    setup(): Promise<boolean>;
}
