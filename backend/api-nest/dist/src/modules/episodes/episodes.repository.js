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
exports.EpisodesRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let EpisodesRepository = class EpisodesRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createEpisodeDto) {
        try {
            return await this.prisma.episode.create({
                data: {
                    ...createEpisodeDto,
                    published_at: createEpisodeDto.published_at
                        ? new Date(createEpisodeDto.published_at)
                        : undefined,
                },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException('Verify your body');
        }
    }
    async findAll() {
        return this.prisma.episode.findMany({
            orderBy: { created_at: 'desc' },
        });
    }
    async findOne(id) {
        const episode = await this.prisma.episode.findUnique({ where: { id } });
        if (!episode) {
            throw new common_1.NotFoundException('Episode not found');
        }
        return episode;
    }
    async update(id, updateEpisodeDto) {
        try {
            return await this.prisma.episode.update({
                where: { id },
                data: {
                    ...updateEpisodeDto,
                    published_at: updateEpisodeDto.published_at
                        ? new Date(updateEpisodeDto.published_at)
                        : undefined,
                },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException('Verify your body or Id in URL');
        }
    }
    async remove(id) {
        try {
            return await this.prisma.episode.delete({ where: { id } });
        }
        catch (error) {
            throw new common_1.NotFoundException('Episode not found');
        }
    }
};
exports.EpisodesRepository = EpisodesRepository;
exports.EpisodesRepository = EpisodesRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EpisodesRepository);
//# sourceMappingURL=episodes.repository.js.map