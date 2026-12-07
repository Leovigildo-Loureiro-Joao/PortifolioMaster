import { PrismaService } from '../prisma/prisma.service';
export declare class OnboardingRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    listActiveTours(): import("../../../generated/prisma/internal/prismaNamespace").PrismaPromise<({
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
    findActiveTour(tourId: string): Promise<{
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
    findStatus(userId: string): Promise<{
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
    start(userId: string, tourId: string): Promise<{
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
    updateProgress(userId: string, tourId: string, currentStepKey: string): Promise<{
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
    complete(userId: string, tourId: string): Promise<{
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
    dismiss(userId: string, tourId: string): Promise<{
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
    private findInProgress;
}
