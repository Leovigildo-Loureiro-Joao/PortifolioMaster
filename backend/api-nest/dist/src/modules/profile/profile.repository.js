"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfilesRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ProfilesRepository = class ProfilesRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createProfileMediaDto) {
        try {
            const profile = await this.prisma.profile.create({
                data: {
                    ...createProfileMediaDto
                }
            });
            return profile;
        }
        catch (error) {
            throw new common_1.BadRequestException("Verify your id");
        }
    }
    async findAll() {
        return this.prisma.profile.findMany({ orderBy: { created_at: 'asc' } });
    }
    async findOne(id) {
        try {
            const profile = await this.prisma.profile.findFirst({
                where: {
                    id: id
                }
            });
            return profile;
        }
        catch (error) {
            throw new common_1.BadRequestException("Verify your id");
        }
    }
    async update(id, updateProfileMediaDto) {
        try {
            const profile = await this.prisma.profile.update({
                where: {
                    id: id
                },
                data: {
                    ...updateProfileMediaDto
                }
            });
            return profile;
        }
        catch (error) {
            throw new common_1.BadRequestException("Verify your id");
        }
    }
    async remove(id) {
        return await this.prisma.profile.delete({
            where: {
                id
            }
        });
    }
};
exports.ProfilesRepository = ProfilesRepository;
exports.ProfilesRepository = ProfilesRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProfilesRepository);
//# sourceMappingURL=profile.repository.js.map