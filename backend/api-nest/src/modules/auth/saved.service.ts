import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { randomBytes, randomInt } from 'node:crypto';
import * as argon2 from 'argon2';

@Injectable()
export class SavedTokensService {

    constructor(
        private prisma:PrismaService,
        private config: ConfigService,
    ){

    }

    async create(userId:string,purpose:'EMAIL_CONFIRMATION'|'PASSWORD_RESET') {
        const secret = randomBytes(32).toString('base64url');
        const tokenHash = await argon2.hash(secret);
        const token= await this.prisma.savedToken.create({
            data: {
                user_id:userId,
                token:tokenHash, 
                purpose,
                expiresAt: new Date(Date.now() + 30 * 60 * 1000),
            },
        });

        const path =
            purpose === 'EMAIL_CONFIRMATION'
                ? '/confirmar-email'
                : '/redefinir-senha';
        // FRONTEND_URL pode ter várias origens separadas por vírgula (CORS);
        // o link do e-mail usa a primeira.
        const frontendUrl = this.config
            .getOrThrow<string>('FRONTEND_URL')
            .split(',')[0]
            .trim();
        const link = new URL(path, frontendUrl);
        link.hash = new URLSearchParams({
            token: `${token.id}.${secret}`,
        }).toString();
        return link.toString();
    }

    async createPasswordResetCode(userId: string): Promise<string> {
        await this.prisma.savedToken.deleteMany({
            where: {
                user_id: userId,
                purpose: 'PASSWORD_RESET',
                usedAt: null,
            },
        });

        const code = randomInt(10_000_000, 100_000_000).toString();
        const tokenHash = await argon2.hash(code);

        await this.prisma.savedToken.create({
            data: {
                user_id: userId,
                token: tokenHash,
                purpose: 'PASSWORD_RESET',
                expiresAt: new Date(Date.now() + 10 * 60 * 1000),
            },
        });

        return code;
    }

    async resetPasswordWithCode(
        userId: string,
        code: string,
        passwordHash: string,
    ): Promise<void> {
        const now = new Date();
        const savedToken = await this.prisma.savedToken.findFirst({
            where: {
                user_id: userId,
                purpose: 'PASSWORD_RESET',
                usedAt: null,
                expiresAt: { gt: now },
                attempts: { lt: 5 },
            },
            orderBy: { expiresAt: 'desc' },
        });

        if (!savedToken) {
            throw new UnauthorizedException('Código inválido ou expirado.');
        }

        const codeMatches = await argon2.verify(savedToken.token, code);

        if (!codeMatches) {
            await this.prisma.savedToken.updateMany({
                where: {
                    id: savedToken.id,
                    usedAt: null,
                    expiresAt: { gt: now },
                    attempts: { lt: 5 },
                },
                data: { attempts: { increment: 1 } },
            });
            throw new UnauthorizedException('Código inválido ou expirado.');
        }

        await this.prisma.$transaction(async (transaction) => {
            const claimedToken = await transaction.savedToken.updateMany({
                where: {
                    id: savedToken.id,
                    purpose: 'PASSWORD_RESET',
                    usedAt: null,
                    expiresAt: { gt: now },
                    attempts: { lt: 5 },
                },
                data: { usedAt: now },
            });

            if (claimedToken.count !== 1) {
                throw new UnauthorizedException(
                    'Código inválido ou expirado.',
                );
            }

            await transaction.adminUser.update({
                where: { id: userId },
                data: { password: passwordHash },
            });
        });
    }


    async verifyEmailConfirmationCreateAccount(token: string) {
        const [id, secret, ...extraParts] = token.split('.');
        if (!id || !secret || extraParts.length > 0) {
            throw new BadRequestException('Invalid or expired confirmation link');
        }

        const savedToken = await this.prisma.savedToken.findUnique({
            where: { id },
        });
        const now = new Date();

        if (
            !savedToken ||
            savedToken.purpose !== 'EMAIL_CONFIRMATION' ||
            savedToken.usedAt ||
            savedToken.expiresAt <= now
        ) {
            throw new UnauthorizedException('Invalid or expired confirmation link');
        }

        const secretMatches = await argon2.verify(savedToken.token, secret);
        if (!secretMatches) {
            throw new UnauthorizedException('Invalid or expired confirmation link');
        }

        await this.prisma.$transaction(async (transaction) => {
            const claimedToken = await transaction.savedToken.updateMany({
                where: {
                    id,
                    purpose: 'EMAIL_CONFIRMATION',
                    usedAt: null,
                    expiresAt: { gt: now },
                },
                data: { usedAt: now },
            });

            if (claimedToken.count !== 1) {
                throw new UnauthorizedException(
                    'Invalid or expired confirmation link',
                );
            }

            const activatedUser = await transaction.adminUser.updateMany({
                where: { id: savedToken.user_id, active: false },
                data: { active: true },
            });

            if (activatedUser.count !== 1) {
                throw new UnauthorizedException(
                    'Invalid or expired confirmation link',
                );
            }
        });

        return { message: 'Email confirmado e conta ativada com sucesso.' };
    }

}
