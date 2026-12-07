import { ConfigService } from '@nestjs/config';
export interface GooglePayload {
    sub: string;
    email: string;
    email_verified: boolean;
    name: string;
    picture?: string;
}
export declare function buildTestEmailMimeMessage(recipient: string): string;
export declare function buildConfirmationEmailMimeMessage(recipient: string, confirmationUrl: string, name?: string): string;
export declare function buildPasswordResetMimeMessage(recipient: string, code: string, name?: string): string;
export declare class GoogleService {
    private config;
    private client;
    private clientId;
    private gmailRefreshToken;
    private gmail;
    constructor(config: ConfigService);
    verify(idToken: string): Promise<GooglePayload>;
    encodeBase64Url(value: any): string;
    sendConfirmationEmail({ recipient, link, name, }: {
        recipient: string;
        link: string;
        name?: string;
    }): Promise<{
        messageId: any;
    }>;
    sendPasswordResetCode({ recipient, code, name, }: {
        recipient: string;
        code: string;
        name?: string;
    }): Promise<{
        messageId: any;
    }>;
    testeSend(email: string): Promise<{
        messageId: any;
    }>;
}
