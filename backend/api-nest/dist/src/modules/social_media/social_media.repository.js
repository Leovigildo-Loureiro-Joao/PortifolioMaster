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
exports.SocialMediasRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SocialMediasRepository = class SocialMediasRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createSocialMediaDto) {
        try {
            const social = await this.prisma.socialLink.create({
                data: {
                    platform: createSocialMediaDto.platform,
                    profile_url: createSocialMediaDto.profile_url,
                    icon_name: createSocialMediaDto.icon_name,
                    created_at: new Date(),
                    updated_at: new Date()
                }
            });
            return social;
        }
        catch (error) {
            throw new common_1.BadRequestException("Verify your body");
        }
    }
    async findAll() {
        const social = await this.prisma.socialLink.findMany();
        return social;
    }
    async findOne(id) {
        try {
            const social = await this.prisma.socialLink.findFirst({
                where: {
                    id: id
                }
            });
            return social;
        }
        catch (error) {
            throw new common_1.BadRequestException("Verify your id");
        }
    }
    async update(id, updateSocialMediaDto) {
        try {
            const social = await this.prisma.socialLink.update({
                where: {
                    id: id
                },
                data: {
                    platform: updateSocialMediaDto.platform,
                    profile_url: updateSocialMediaDto.profile_url,
                    icon_name: updateSocialMediaDto.icon_name
                }
            });
            return social;
        }
        catch (error) {
            throw new common_1.BadRequestException("Verify your body or Id in URL");
        }
    }
    async remove(id) {
        return await this.prisma.socialLink.delete({
            where: {
                id
            }
        });
    }
};
exports.SocialMediasRepository = SocialMediasRepository;
exports.SocialMediasRepository = SocialMediasRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SocialMediasRepository);
//# sourceMappingURL=social_media.repository.js.map