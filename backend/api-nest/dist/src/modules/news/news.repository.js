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
exports.NewsRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let NewsRepository = class NewsRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createNewsDto) {
        try {
            return await this.prisma.news.create({
                data: {
                    ...createNewsDto,
                    published_at: createNewsDto.published_at
                        ? new Date(createNewsDto.published_at)
                        : undefined,
                },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException('Verify your body');
        }
    }
    async findAll() {
        return this.prisma.news.findMany({
            orderBy: { created_at: 'desc' },
        });
    }
    async findOne(id) {
        const news = await this.prisma.news.findUnique({ where: { id } });
        if (!news) {
            throw new common_1.NotFoundException('News not found');
        }
        return news;
    }
    async update(id, updateNewsDto) {
        try {
            return await this.prisma.news.update({
                where: { id },
                data: {
                    ...updateNewsDto,
                    published_at: updateNewsDto.published_at
                        ? new Date(updateNewsDto.published_at)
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
            return await this.prisma.news.delete({ where: { id } });
        }
        catch (error) {
            throw new common_1.NotFoundException('News not found');
        }
    }
};
exports.NewsRepository = NewsRepository;
exports.NewsRepository = NewsRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], NewsRepository);
//# sourceMappingURL=news.repository.js.map