import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OnboardingRepository {
  constructor(private readonly prisma: PrismaService) {}

  listActiveTours() {
    return this.prisma.onboardingTour.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'asc' },
      include: { steps: { orderBy: { order: 'asc' } } },
    });
  }

  async findActiveTour(tourId: string) {
    const tour = await this.prisma.onboardingTour.findUnique({
      where: { id: tourId },
      include: { steps: { orderBy: { order: 'asc' } } },
    });
    if (!tour || !tour.isActive) {
      throw new NotFoundException('Onboarding tour not found');
    }
    return tour;
  }

  async findStatus(userId: string) {
    const progress = await this.prisma.onboardingProgress.findMany({
      where: { userId },
      include: {
        tour: { include: { steps: { orderBy: { order: 'asc' } } } },
      },
      orderBy: { updatedAt: 'desc' },
    });
    return { progress };
  }

  async start(userId: string, tourId: string) {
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

  async updateProgress(
    userId: string,
    tourId: string,
    currentStepKey: string,
  ) {
    const progress = await this.findInProgress(userId, tourId);
    if (!progress.tour.steps.some((step) => step.key === currentStepKey)) {
      throw new BadRequestException('Onboarding step does not belong to tour');
    }
    return this.prisma.onboardingProgress.update({
      where: { id: progress.id },
      data: { currentStepKey },
      include: {
        tour: { include: { steps: { orderBy: { order: 'asc' } } } },
      },
    });
  }

  async complete(userId: string, tourId: string) {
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

  async dismiss(userId: string, tourId: string) {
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

  private async findInProgress(userId: string, tourId: string) {
    const progress = await this.prisma.onboardingProgress.findUnique({
      where: {
        userId_tourId: { userId, tourId },
      },
      include: { tour: { include: { steps: true } } },
    });
    if (!progress) {
      throw new NotFoundException('Onboarding tour has not been started');
    }
    if (progress.status !== 'IN_PROGRESS') {
      throw new ConflictException('Onboarding tour is no longer in progress');
    }
    return progress;
  }
}
