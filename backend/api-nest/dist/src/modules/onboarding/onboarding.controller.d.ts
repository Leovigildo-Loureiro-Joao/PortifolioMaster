import { OnboardingService } from './onboarding.service';
import { StartTourDto } from './dto/start-tour.dto';
import { TourActionDto } from './dto/tour-action.dto';
import { UpdateProgressDto } from './dto/update-progress.dto';
export declare class OnboardingController {
    private readonly service;
    constructor(service: OnboardingService);
    getStatus(user: {
        id: string;
    }): Promise<{
        progress: ({
            tour: {
                steps: {
                    id: string;
                    title: string;
                    description: string;
                    key: string;
                    tourId: string;
                    order: number;
                    target: string;
                    side: string | null;
                    config: import("@prisma/client/runtime/client").JsonValue | null;
                }[];
            } & {
                id: string;
                title: string;
                description: string;
                key: string;
                version: string;
                isActive: boolean;
                createdAt: Date;
            };
        } & {
            id: string;
            status: import("../../../generated/prisma/enums").OnboardingStatus;
            tourId: string;
            userId: string;
            currentStepKey: string | null;
            startedAt: Date;
            completedAt: Date | null;
            updatedAt: Date;
        })[];
    }>;
    getTours(): import("../../../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        steps: {
            id: string;
            title: string;
            description: string;
            key: string;
            tourId: string;
            order: number;
            target: string;
            side: string | null;
            config: import("@prisma/client/runtime/client").JsonValue | null;
        }[];
    } & {
        id: string;
        title: string;
        description: string;
        key: string;
        version: string;
        isActive: boolean;
        createdAt: Date;
    })[]>;
    getTour(tourId: string): Promise<{
        steps: {
            id: string;
            title: string;
            description: string;
            key: string;
            tourId: string;
            order: number;
            target: string;
            side: string | null;
            config: import("@prisma/client/runtime/client").JsonValue | null;
        }[];
    } & {
        id: string;
        title: string;
        description: string;
        key: string;
        version: string;
        isActive: boolean;
        createdAt: Date;
    }>;
    start(dto: StartTourDto, user: {
        id: string;
    }): Promise<{
        tour: {
            steps: {
                id: string;
                title: string;
                description: string;
                key: string;
                tourId: string;
                order: number;
                target: string;
                side: string | null;
                config: import("@prisma/client/runtime/client").JsonValue | null;
            }[];
        } & {
            id: string;
            title: string;
            description: string;
            key: string;
            version: string;
            isActive: boolean;
            createdAt: Date;
        };
    } & {
        id: string;
        status: import("../../../generated/prisma/enums").OnboardingStatus;
        tourId: string;
        userId: string;
        currentStepKey: string | null;
        startedAt: Date;
        completedAt: Date | null;
        updatedAt: Date;
    }>;
    updateProgress(dto: UpdateProgressDto, user: {
        id: string;
    }): Promise<{
        tour: {
            steps: {
                id: string;
                title: string;
                description: string;
                key: string;
                tourId: string;
                order: number;
                target: string;
                side: string | null;
                config: import("@prisma/client/runtime/client").JsonValue | null;
            }[];
        } & {
            id: string;
            title: string;
            description: string;
            key: string;
            version: string;
            isActive: boolean;
            createdAt: Date;
        };
    } & {
        id: string;
        status: import("../../../generated/prisma/enums").OnboardingStatus;
        tourId: string;
        userId: string;
        currentStepKey: string | null;
        startedAt: Date;
        completedAt: Date | null;
        updatedAt: Date;
    }>;
    complete(dto: TourActionDto, user: {
        id: string;
    }): Promise<{
        tour: {
            steps: {
                id: string;
                title: string;
                description: string;
                key: string;
                tourId: string;
                order: number;
                target: string;
                side: string | null;
                config: import("@prisma/client/runtime/client").JsonValue | null;
            }[];
        } & {
            id: string;
            title: string;
            description: string;
            key: string;
            version: string;
            isActive: boolean;
            createdAt: Date;
        };
    } & {
        id: string;
        status: import("../../../generated/prisma/enums").OnboardingStatus;
        tourId: string;
        userId: string;
        currentStepKey: string | null;
        startedAt: Date;
        completedAt: Date | null;
        updatedAt: Date;
    }>;
    dismiss(dto: TourActionDto, user: {
        id: string;
    }): Promise<{
        tour: {
            steps: {
                id: string;
                title: string;
                description: string;
                key: string;
                tourId: string;
                order: number;
                target: string;
                side: string | null;
                config: import("@prisma/client/runtime/client").JsonValue | null;
            }[];
        } & {
            id: string;
            title: string;
            description: string;
            key: string;
            version: string;
            isActive: boolean;
            createdAt: Date;
        };
    } & {
        id: string;
        status: import("../../../generated/prisma/enums").OnboardingStatus;
        tourId: string;
        userId: string;
        currentStepKey: string | null;
        startedAt: Date;
        completedAt: Date | null;
        updatedAt: Date;
    }>;
}
