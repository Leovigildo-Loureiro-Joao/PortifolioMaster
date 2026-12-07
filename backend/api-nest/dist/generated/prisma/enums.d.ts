export declare const OnboardingStatus: {
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly COMPLETED: "COMPLETED";
    readonly DISMISSED: "DISMISSED";
};
export type OnboardingStatus = (typeof OnboardingStatus)[keyof typeof OnboardingStatus];
