"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SavedTokensService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_service_1 = require("../prisma/prisma.service");
const node_crypto_1 = require("node:crypto");
const argon2 = __importStar(require("argon2"));
let SavedTokensService = class SavedTokensService {
    prisma;
    config;
    constructor(prisma, config) {
        this.prisma = prisma;
        this.config = config;
    }
    async create(userId, purpose) {
        const secret = (0, node_crypto_1.randomBytes)(32).toString('base64url');
        const tokenHash = await argon2.hash(secret);
        const token = await this.prisma.savedToken.create({
            data: {
                user_id: userId,
                token: tokenHash,
                purpose,
                expiresAt: new Date(Date.now() + 30 * 60 * 1000),
            },
        });
        const path = purpose === 'EMAIL_CONFIRMATION'
            ? '/confirmar-email'
            : '/redefinir-senha';
        const frontendUrl = this.config
            .getOrThrow('FRONTEND_URL')
            .split(',')[0]
            .trim();
        const link = new URL(path, frontendUrl);
        link.hash = new URLSearchParams({
            token: `${token.id}.${secret}`,
        }).toString();
        return link.toString();
    }
    async createPasswordResetCode(userId) {
        await this.prisma.savedToken.deleteMany({
            where: {
                user_id: userId,
                purpose: 'PASSWORD_RESET',
                usedAt: null,
            },
        });
        const code = (0, node_crypto_1.randomInt)(10_000_000, 100_000_000).toString();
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
    async resetPasswordWithCode(userId, code, passwordHash) {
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
            throw new common_1.UnauthorizedException('Código inválido ou expirado.');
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
            throw new common_1.UnauthorizedException('Código inválido ou expirado.');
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
                throw new common_1.UnauthorizedException('Código inválido ou expirado.');
            }
            await transaction.adminUser.update({
                where: { id: userId },
                data: { password: passwordHash },
            });
        });
    }
    async verifyEmailConfirmationCreateAccount(token) {
        const [id, secret, ...extraParts] = token.split('.');
        if (!id || !secret || extraParts.length > 0) {
            throw new common_1.BadRequestException('Invalid or expired confirmation link');
        }
        const savedToken = await this.prisma.savedToken.findUnique({
            where: { id },
        });
        const now = new Date();
        if (!savedToken ||
            savedToken.purpose !== 'EMAIL_CONFIRMATION' ||
            savedToken.usedAt ||
            savedToken.expiresAt <= now) {
            throw new common_1.UnauthorizedException('Invalid or expired confirmation link');
        }
        const secretMatches = await argon2.verify(savedToken.token, secret);
        if (!secretMatches) {
            throw new common_1.UnauthorizedException('Invalid or expired confirmation link');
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
                throw new common_1.UnauthorizedException('Invalid or expired confirmation link');
            }
            const activatedUser = await transaction.adminUser.updateMany({
                where: { id: savedToken.user_id, active: false },
                data: { active: true },
            });
            if (activatedUser.count !== 1) {
                throw new common_1.UnauthorizedException('Invalid or expired confirmation link');
            }
        });
        return { message: 'Email confirmado e conta ativada com sucesso.' };
    }
};
exports.SavedTokensService = SavedTokensService;
exports.SavedTokensService = SavedTokensService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        config_1.ConfigService])
], SavedTokensService);
//# sourceMappingURL=saved.service.js.map