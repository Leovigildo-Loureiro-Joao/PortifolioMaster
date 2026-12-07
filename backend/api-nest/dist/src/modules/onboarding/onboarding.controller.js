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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OnboardingController = void 0;
const common_1 = require("@nestjs/common");
const decorator_1 = require("../../common/decorator");
const guard_1 = require("../../common/guard");
const onboarding_service_1 = require("./onboarding.service");
const start_tour_dto_1 = require("./dto/start-tour.dto");
const tour_action_dto_1 = require("./dto/tour-action.dto");
const update_progress_dto_1 = require("./dto/update-progress.dto");
let OnboardingController = class OnboardingController {
    service;
    constructor(service) {
        this.service = service;
    }
    getStatus(user) {
        return this.service.getStatus(user.id);
    }
    getTours() {
        return this.service.getTours();
    }
    getTour(tourId) {
        return this.service.getTour(tourId);
    }
    start(dto, user) {
        return this.service.start(user.id, dto.tourId);
    }
    updateProgress(dto, user) {
        return this.service.updateProgress(user.id, dto.tourId, dto.currentStepKey);
    }
    complete(dto, user) {
        return this.service.complete(user.id, dto.tourId);
    }
    dismiss(dto, user) {
        return this.service.dismiss(user.id, dto.tourId);
    }
};
exports.OnboardingController = OnboardingController;
__decorate([
    (0, common_1.Get)('status'),
    __param(0, (0, decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], OnboardingController.prototype, "getStatus", null);
__decorate([
    (0, common_1.Get)('tours'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OnboardingController.prototype, "getTours", null);
__decorate([
    (0, common_1.Get)('tours/:tourId'),
    __param(0, (0, common_1.Param)('tourId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], OnboardingController.prototype, "getTour", null);
__decorate([
    (0, common_1.Post)('start'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [start_tour_dto_1.StartTourDto, Object]),
    __metadata("design:returntype", void 0)
], OnboardingController.prototype, "start", null);
__decorate([
    (0, common_1.Patch)('progress'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_progress_dto_1.UpdateProgressDto, Object]),
    __metadata("design:returntype", void 0)
], OnboardingController.prototype, "updateProgress", null);
__decorate([
    (0, common_1.Post)('complete'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tour_action_dto_1.TourActionDto, Object]),
    __metadata("design:returntype", void 0)
], OnboardingController.prototype, "complete", null);
__decorate([
    (0, common_1.Post)('dismiss'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tour_action_dto_1.TourActionDto, Object]),
    __metadata("design:returntype", void 0)
], OnboardingController.prototype, "dismiss", null);
exports.OnboardingController = OnboardingController = __decorate([
    (0, common_1.UseGuards)(guard_1.JWTGuards, guard_1.UsersGuards),
    (0, common_1.Controller)('onboarding'),
    __metadata("design:paramtypes", [onboarding_service_1.OnboardingService])
], OnboardingController);
//# sourceMappingURL=onboarding.controller.js.map