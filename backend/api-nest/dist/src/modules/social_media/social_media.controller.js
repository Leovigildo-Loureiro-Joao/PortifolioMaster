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
exports.SocialMediasController = void 0;
const common_1 = require("@nestjs/common");
const social_media_service_1 = require("./social_media.service");
const change_social_media_dto_1 = require("./dto/change-social_media.dto");
const guard_1 = require("../../common/guard");
let SocialMediasController = class SocialMediasController {
    sService;
    constructor(sService) {
        this.sService = sService;
    }
    create(createSocialMediaDto) {
        return this.sService.create(createSocialMediaDto);
    }
    findAll() {
        return this.sService.findAll();
    }
    findOne(id) {
        return this.sService.findOne(id);
    }
    update(id, updateSocialMediaDto) {
        return this.sService.update(id, updateSocialMediaDto);
    }
    remove(id) {
        return this.sService.remove(id);
    }
};
exports.SocialMediasController = SocialMediasController;
__decorate([
    (0, common_1.UseGuards)(guard_1.JWTGuards, guard_1.UsersGuards, guard_1.ContentWriteGuards),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [change_social_media_dto_1.ChangeSocialMediaDto]),
    __metadata("design:returntype", void 0)
], SocialMediasController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SocialMediasController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SocialMediasController.prototype, "findOne", null);
__decorate([
    (0, common_1.UseGuards)(guard_1.JWTGuards, guard_1.UsersGuards, guard_1.ContentWriteGuards),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, change_social_media_dto_1.ChangeSocialMediaDto]),
    __metadata("design:returntype", void 0)
], SocialMediasController.prototype, "update", null);
__decorate([
    (0, common_1.UseGuards)(guard_1.JWTGuards, guard_1.UsersGuards, guard_1.ContentDeleteGuards),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SocialMediasController.prototype, "remove", null);
exports.SocialMediasController = SocialMediasController = __decorate([
    (0, common_1.Controller)('social_medias'),
    __metadata("design:paramtypes", [social_media_service_1.SocialMediasService])
], SocialMediasController);
//# sourceMappingURL=social_media.controller.js.map