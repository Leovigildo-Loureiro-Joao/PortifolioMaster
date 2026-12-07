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
exports.CareerHistoryController = void 0;
const common_1 = require("@nestjs/common");
const guard_1 = require("../../common/guard");
const career_history_service_1 = require("./career_history.service");
const create_career_history_dto_1 = require("./dto/create-career-history.dto");
const update_career_history_dto_1 = require("./dto/update-career-history.dto");
let CareerHistoryController = class CareerHistoryController {
    service;
    constructor(service) {
        this.service = service;
    }
    create(createCareerHistoryDto) {
        return this.service.create(createCareerHistoryDto);
    }
    findAll() {
        return this.service.findAll();
    }
    findOne(id) {
        return this.service.findOne(id);
    }
    update(id, updateCareerHistoryDto) {
        return this.service.update(id, updateCareerHistoryDto);
    }
    remove(id) {
        return this.service.remove(id);
    }
};
exports.CareerHistoryController = CareerHistoryController;
__decorate([
    (0, common_1.UseGuards)(guard_1.JWTGuards, guard_1.UsersGuards, guard_1.ContentWriteGuards),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_career_history_dto_1.CreateCareerHistoryDto]),
    __metadata("design:returntype", void 0)
], CareerHistoryController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CareerHistoryController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CareerHistoryController.prototype, "findOne", null);
__decorate([
    (0, common_1.UseGuards)(guard_1.JWTGuards, guard_1.UsersGuards, guard_1.ContentWriteGuards),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_career_history_dto_1.UpdateCareerHistoryDto]),
    __metadata("design:returntype", void 0)
], CareerHistoryController.prototype, "update", null);
__decorate([
    (0, common_1.UseGuards)(guard_1.JWTGuards, guard_1.UsersGuards, guard_1.ContentDeleteGuards),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CareerHistoryController.prototype, "remove", null);
exports.CareerHistoryController = CareerHistoryController = __decorate([
    (0, common_1.Controller)('career_history'),
    __metadata("design:paramtypes", [career_history_service_1.CareerHistoryService])
], CareerHistoryController);
//# sourceMappingURL=career_history.controller.js.map