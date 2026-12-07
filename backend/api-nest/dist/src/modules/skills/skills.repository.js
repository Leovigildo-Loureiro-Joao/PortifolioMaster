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
exports.SkillsRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SkillsRepository = class SkillsRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createDto) {
        try {
            return await this.prisma.skills.create({
                data: { ...createDto },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException('Verify your body');
        }
    }
    async findAll() {
        return this.prisma.skills.findMany({
            orderBy: { created_at: 'asc' },
        });
    }
    async findOne(id) {
        const category = await this.prisma.skills.findUnique({
            where: { id }
        });
        if (!category) {
            throw new common_1.NotFoundException('Skill not found');
        }
        return category;
    }
    async update(id, updateDto) {
        try {
            return await this.prisma.skills.update({
                where: { id },
                data: { ...updateDto },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException('Verify your body or Id in URL');
        }
    }
    async remove(id) {
        try {
            return await this.prisma.skills.delete({ where: { id } });
        }
        catch (error) {
            throw new common_1.NotFoundException('Skill not found');
        }
    }
};
exports.SkillsRepository = SkillsRepository;
exports.SkillsRepository = SkillsRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SkillsRepository);
//# sourceMappingURL=skills.repository.js.map