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
exports.ArticlesRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ArticlesRepository = class ArticlesRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createArticleDto) {
        try {
            return await this.prisma.post.create({
                data: {
                    ...createArticleDto,
                    published_at: createArticleDto.published_at
                        ? new Date(createArticleDto.published_at)
                        : undefined,
                },
                include: { category: true },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException('Verify your body');
        }
    }
    async findAll() {
        return this.prisma.post.findMany({
            include: { category: true },
            orderBy: { created_at: 'desc' },
        });
    }
    async findOne(id) {
        const article = await this.prisma.post.findUnique({
            where: { id },
            include: { category: true },
        });
        if (!article) {
            throw new common_1.NotFoundException('Article not found');
        }
        return article;
    }
    async update(id, updateArticleDto) {
        try {
            return await this.prisma.post.update({
                where: { id },
                data: {
                    ...updateArticleDto,
                    published_at: updateArticleDto.published_at
                        ? new Date(updateArticleDto.published_at)
                        : undefined,
                },
                include: { category: true },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException('Verify your body or Id in URL');
        }
    }
    async remove(id) {
        try {
            return await this.prisma.post.delete({ where: { id } });
        }
        catch (error) {
            throw new common_1.NotFoundException('Article not found');
        }
    }
};
exports.ArticlesRepository = ArticlesRepository;
exports.ArticlesRepository = ArticlesRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ArticlesRepository);
//# sourceMappingURL=articles.repository.js.map