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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const argon = __importStar(require("argon2"));
const client_1 = require("../../../generated/prisma/client");
const google_service_1 = require("./google.service");
const admin_users_repository_1 = require("../admin_users/admin_users.repository");
const saved_service_1 = require("./saved.service");
let AuthService = class AuthService {
    config;
    jwtService;
    googleService;
    savedTokenService;
    adminUserRepository;
    constructor(config, jwtService, googleService, savedTokenService, adminUserRepository) {
        this.config = config;
        this.jwtService = jwtService;
        this.googleService = googleService;
        this.savedTokenService = savedTokenService;
        this.adminUserRepository = adminUserRepository;
    }
    async createInitialAdmin(dto) {
        const user = await this.adminUserRepository.createFirstAdmin(dto);
        const link = await this.savedTokenService.create(user.id, 'EMAIL_CONFIRMATION');
        await this.sendEmail({
            recipient: user.email,
            link,
            name: user.name ?? undefined,
        });
        return {
            message: 'Enviamos um link de confirmação para o email do administrador.',
        };
    }
    async exitsAdmin() {
        return await this.adminUserRepository.existingAdmin();
    }
    async sing_up(dto) {
        try {
            const other = await this.adminUserRepository.findByEmail(dto.email);
            var userId = "";
            if (other != null) {
                userId = other.id;
            }
            else {
                const user = await this.adminUserRepository.create(dto);
                userId = user.id;
            }
            const link = await this.savedTokenService.create(userId, 'EMAIL_CONFIRMATION');
            await this.sendEmail({
                recipient: dto.email,
                link,
                name: dto.nome,
            });
            return {
                message: 'Enviamos um link de confirmação para o seu email.',
            };
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                throw new common_1.ForbiddenException('Credentials taken');
            }
            throw error;
        }
    }
    async sing_in(dto) {
        const user = await this.adminUserRepository.findByEmail(dto.email);
        if (!user || !user.password) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        if (!user.active) {
            throw new common_1.UnauthorizedException('Confirme seu email antes de entrar.');
        }
        const passwordMatches = await argon.verify(user.password, dto.password);
        if (!passwordMatches) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        return this.issueTokens(user);
    }
    async refreshSing(authorization, refreshToken) {
        const token = refreshToken ?? authorization?.replace(/^Bearer\s+/i, '').trim();
        if (!token) {
            throw new common_1.UnauthorizedException('Refresh token is required');
        }
        let payload;
        try {
            payload = await this.jwtService.verifyAsync(token, {
                secret: this.refreshSecret,
            });
        }
        catch {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
        if (payload.type !== 'refresh') {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
        const user = await this.adminUserRepository.findById(payload.sub);
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
        return this.issueTokens(user);
    }
    async googleLogin(idToken) {
        const googleUser = await this.googleService.verify(idToken);
        let user = await this.adminUserRepository.findByGoogleId(googleUser.sub);
        if (!user) {
            user = await this.adminUserRepository.findByEmail(googleUser.email);
            if (!user) {
                throw new common_1.ForbiddenException('Google account not registered');
            }
            if (user.google_id && user.google_id !== googleUser.sub) {
                throw new common_1.ForbiddenException('Google account already linked to another user');
            }
            user = await this.adminUserRepository.linkGoogle(user.id, googleUser.sub);
        }
        if (!user.active) {
            throw new common_1.UnauthorizedException('Confirme seu email antes de entrar.');
        }
        return this.issueTokens(user);
    }
    async linkGoogle(dto, userId) {
        const googleUser = await this.googleService.verify(dto.id_token);
        if (googleUser.email.toLowerCase() !== dto.email.toLowerCase()) {
            throw new common_1.ForbiddenException('Google email does not match');
        }
        const user = userId
            ? await this.adminUserRepository.findById(userId)
            : await this.adminUserRepository.findByEmail(dto.email);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        if (user.email.toLowerCase() !== googleUser.email.toLowerCase()) {
            throw new common_1.ForbiddenException('Google email does not match');
        }
        const linkedUser = await this.adminUserRepository.findByGoogleId(googleUser.sub);
        if (linkedUser && linkedUser.id !== user.id) {
            throw new common_1.ForbiddenException('Google account already linked to another user');
        }
        await this.adminUserRepository.linkGoogle(user.id, googleUser.sub);
        return { message: 'Google account linked successfully' };
    }
    async sendTestEmail(email) {
        return this.googleService.testeSend(email);
    }
    async sendEmail({ recipient, link, name }) {
        return this.googleService.sendConfirmationEmail({ recipient, link, name });
    }
    async confirmEmail(token) {
        return this.savedTokenService.verifyEmailConfirmationCreateAccount(token);
    }
    async requestPasswordReset(dto) {
        const user = await this.adminUserRepository.findByEmail(dto.email);
        const isAdmin = user?.role === 'admin' || user?.role === 'administrador';
        if (user && isAdmin && user.active) {
            const code = await this.savedTokenService.createPasswordResetCode(user.id);
            await this.googleService.sendPasswordResetCode({
                recipient: user.email,
                code,
                name: user.name ?? user.email,
            });
        }
        return {
            message: 'Se a conta puder recuperar a senha, enviaremos um código para o email cadastrado.',
        };
    }
    async completePasswordReset(dto) {
        const user = await this.adminUserRepository.findByEmail(dto.email);
        const isAdmin = user?.role === 'admin' || user?.role === 'administrador';
        if (!user || !isAdmin || !user.active) {
            throw new common_1.UnauthorizedException('Código inválido ou expirado.');
        }
        const passwordHash = await argon.hash(dto.newPassword);
        await this.savedTokenService.resetPasswordWithCode(user.id, dto.code, passwordHash);
        return { message: 'Senha redefinida com sucesso.' };
    }
    async issueTokens(user) {
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };
        const [token, refresh_token] = await Promise.all([
            this.jwtService.signAsync({ ...payload, type: 'access' }, {
                secret: this.accessSecret,
                expiresIn: (this.config.get('JWT_EXPIRES_IN') ??
                    '15m'),
            }),
            this.jwtService.signAsync({ ...payload, type: 'refresh' }, {
                secret: this.refreshSecret,
                expiresIn: (this.config.get('JWT_REFRESH_EXPIRES_IN') ??
                    '7d'),
            }),
        ]);
        return {
            token,
            refresh_token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
                google_id: user.google_id,
            },
        };
    }
    get accessSecret() {
        return this.config.getOrThrow('JWT_SECRET');
    }
    get refreshSecret() {
        return (this.config.get('JWT_REFRESH') ?? this.accessSecret);
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        jwt_1.JwtService,
        google_service_1.GoogleService,
        saved_service_1.SavedTokensService,
        admin_users_repository_1.AdminUserRepository])
], AuthService);
//# sourceMappingURL=auth.service.js.map