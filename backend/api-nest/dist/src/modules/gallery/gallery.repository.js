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
exports.GalleryRepository = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../../../generated/prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let GalleryRepository = class GalleryRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    handleUnique(error) {
        if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
            error.code === 'P2002') {
            throw new common_1.ConflictException('Gallery slot already in use');
        }
        throw error;
    }
    async create(dto) {
        try {
            return await this.prisma.galleryPhoto.create({ data: dto });
        }
        catch (error) {
            this.handleUnique(error);
        }
    }
    findAll() {
        return this.prisma.galleryPhoto.findMany({ orderBy: { slot: 'asc' } });
    }
    async findOne(id) {
        const photo = await this.prisma.galleryPhoto.findUnique({ where: { id } });
        if (!photo)
            throw new common_1.NotFoundException('Gallery photo not found');
        return photo;
    }
    async update(id, dto) {
        await this.findOne(id);
        try {
            return await this.prisma.galleryPhoto.update({ where: { id }, data: dto });
        }
        catch (error) {
            this.handleUnique(error);
        }
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.galleryPhoto.delete({ where: { id } });
    }
};
exports.GalleryRepository = GalleryRepository;
exports.GalleryRepository = GalleryRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GalleryRepository);
//# sourceMappingURL=gallery.repository.js.map