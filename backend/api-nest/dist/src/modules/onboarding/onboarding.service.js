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
exports.OnboardingService = void 0;
const common_1 = require("@nestjs/common");
const onboarding_repository_1 = require("./onboarding.repository");
let OnboardingService = class OnboardingService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    getStatus(userId) {
        return this.repository.findStatus(userId);
    }
    getTours() {
        return this.repository.listActiveTours();
    }
    getTour(tourId) {
        return this.repository.findActiveTour(tourId);
    }
    start(userId, tourId) {
        return this.repository.start(userId, tourId);
    }
    updateProgress(userId, tourId, currentStepKey) {
        return this.repository.updateProgress(userId, tourId, currentStepKey);
    }
    complete(userId, tourId) {
        return this.repository.complete(userId, tourId);
    }
    dismiss(userId, tourId) {
        return this.repository.dismiss(userId, tourId);
    }
};
exports.OnboardingService = OnboardingService;
exports.OnboardingService = OnboardingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [onboarding_repository_1.OnboardingRepository])
], OnboardingService);
//# sourceMappingURL=onboarding.service.js.map