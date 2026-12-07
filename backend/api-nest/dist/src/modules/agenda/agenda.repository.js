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
exports.AgendaRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let AgendaRepository = class AgendaRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(dto) {
        return this.prisma.agenda.create({
            data: {
                ...dto,
                data: new Date(dto.data),
            },
        });
    }
    findAll() {
        return this.prisma.agenda.findMany({
            orderBy: { data: 'asc' },
        });
    }
    async findOne(id) {
        const agenda = await this.prisma.agenda.findUnique({ where: { id } });
        if (!agenda) {
            throw new common_1.NotFoundException('Agenda event not found');
        }
        return agenda;
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.agenda.update({
            where: { id },
            data: {
                ...dto,
                data: dto.data === undefined ? undefined : new Date(dto.data),
            },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.agenda.delete({ where: { id } });
    }
};
exports.AgendaRepository = AgendaRepository;
exports.AgendaRepository = AgendaRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AgendaRepository);
//# sourceMappingURL=agenda.repository.js.map