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
exports.OnboardingRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let OnboardingRepository = class OnboardingRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    listActiveTours() {
        return this.prisma.onboardingTour.findMany({
            where: { isActive: true },
            orderBy: { createdAt: 'asc' },
            include: { steps: { orderBy: { order: 'asc' } } },
        });
    }
    async findActiveTour(tourId) {
        const tour = await this.prisma.onboardingTour.findUnique({
            where: { id: tourId },
            include: { steps: { orderBy: { order: 'asc' } } },
        });
        if (!tour || !tour.isActive) {
            throw new common_1.NotFoundException('Onboarding tour not found');
        }
        return tour;
    }
    async findStatus(userId) {
        const progress = await this.prisma.onboardingProgress.findMany({
            where: { userId },
            include: {
                tour: { include: { steps: { orderBy: { order: 'asc' } } } },
            },
            orderBy: { updatedAt: 'desc' },
        });
        return { progress };
    }
    async start(userId, tourId) {
        const tour = await this.findActiveTour(tourId);
        return this.prisma.onboardingProgress.upsert({
            where: {
                userId_tourId: { userId, tourId },
            },
            create: {
                userId,
                tourId,
                currentStepKey: tour.steps[0]?.key ?? null,
                status: 'IN_PROGRESS',
            },
            update: {
                currentStepKey: tour.steps[0]?.key ?? null,
                status: 'IN_PROGRESS',
                startedAt: new Date(),
                completedAt: null,
            },
            include: {
                tour: { include: { steps: { orderBy: { order: 'asc' } } } },
            },
        });
    }
    async updateProgress(userId, tourId, currentStepKey) {
        const progress = await this.findInProgress(userId, tourId);
        if (!progress.tour.steps.some((step) => step.key === currentStepKey)) {
            throw new common_1.BadRequestException('Onboarding step does not belong to tour');
        }
        return this.prisma.onboardingProgress.update({
            where: { id: progress.id },
            data: { currentStepKey },
            include: {
                tour: { include: { steps: { orderBy: { order: 'asc' } } } },
            },
        });
    }
    async complete(userId, tourId) {
        const progress = await this.findInProgress(userId, tourId);
        return this.prisma.onboardingProgress.update({
            where: { id: progress.id },
            data: {
                status: 'COMPLETED',
                completedAt: new Date(),
            },
            include: {
                tour: { include: { steps: { orderBy: { order: 'asc' } } } },
            },
        });
    }
    async dismiss(userId, tourId) {
        const progress = await this.findInProgress(userId, tourId);
        return this.prisma.onboardingProgress.update({
            where: { id: progress.id },
            data: {
                status: 'DISMISSED',
                completedAt: null,
            },
            include: {
                tour: { include: { steps: { orderBy: { order: 'asc' } } } },
            },
        });
    }
    async findInProgress(userId, tourId) {
        const progress = await this.prisma.onboardingProgress.findUnique({
            where: {
                userId_tourId: { userId, tourId },
            },
            include: { tour: { include: { steps: true } } },
        });
        if (!progress) {
            throw new common_1.NotFoundException('Onboarding tour has not been started');
        }
        if (progress.status !== 'IN_PROGRESS') {
            throw new common_1.ConflictException('Onboarding tour is no longer in progress');
        }
        return progress;
    }
};
exports.OnboardingRepository = OnboardingRepository;
exports.OnboardingRepository = OnboardingRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OnboardingRepository);
//# sourceMappingURL=onboarding.repository.js.map