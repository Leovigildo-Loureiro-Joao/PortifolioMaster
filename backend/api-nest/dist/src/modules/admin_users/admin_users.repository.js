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
exports.AdminUserRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const argon = __importStar(require("argon2"));
let AdminUserRepository = class AdminUserRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const password = await argon.hash(dto.password);
        return this.prisma.adminUser.create({
            data: {
                name: dto.nome,
                password,
                role: dto.role ?? 'user',
                email: dto.email,
            },
        });
    }
    async existingAdmin() {
        const existingAdmin = await this.prisma.adminUser.findFirst({
            where: { role: { in: ['admin', 'administrador'] } },
            select: { id: true },
        });
        return existingAdmin != null;
    }
    async createFirstAdmin(dto) {
        const password = await argon.hash(dto.password);
        const existingAdmin = await this.prisma.adminUser.findFirst({
            where: { role: { in: ['admin', 'administrador'] } },
            select: { id: true },
        });
        if (existingAdmin) {
            throw new common_1.ConflictException('An administrator already exists');
        }
        return this.prisma.adminUser.create({
            data: {
                name: dto.nome,
                password,
                role: 'admin',
                email: dto.email,
            },
        });
    }
    async createFromGoogle(data) {
        return this.prisma.adminUser.create({
            data: {
                email: data.email,
                name: data.name ?? null,
                role: 'user',
                google_id: data.googleId,
            },
        });
    }
    findByEmail(email) {
        return this.prisma.adminUser.findUnique({ where: { email } });
    }
    findById(id) {
        return this.prisma.adminUser.findUnique({ where: { id } });
    }
    findByGoogleId(googleId) {
        return this.prisma.adminUser.findUnique({ where: { google_id: googleId } });
    }
    linkGoogle(id, googleId) {
        return this.prisma.adminUser.update({
            where: { id },
            data: { google_id: googleId },
        });
    }
    listUsers() {
        return this.prisma.adminUser.findMany({
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                active: true,
                created_at: true,
            },
            orderBy: { created_at: 'desc' },
        });
    }
    async updatePassword(id, newPassword) {
        const user = await this.prisma.adminUser.findUnique({
            where: { id },
            select: { id: true },
        });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        const password = await argon.hash(newPassword);
        await this.prisma.adminUser.update({
            where: { id },
            data: { password },
        });
    }
    async updateRole(id, role) {
        const user = await this.prisma.adminUser.findUnique({
            where: { id },
            select: { id: true, role: true },
        });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        if (user.role === 'admin' || user.role === 'administrador') {
            throw new common_1.ForbiddenException('The administrator role cannot be changed');
        }
        await this.prisma.adminUser.update({
            where: { id },
            data: { role },
        });
    }
};
exports.AdminUserRepository = AdminUserRepository;
exports.AdminUserRepository = AdminUserRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AdminUserRepository);
//# sourceMappingURL=admin_users.repository.js.map