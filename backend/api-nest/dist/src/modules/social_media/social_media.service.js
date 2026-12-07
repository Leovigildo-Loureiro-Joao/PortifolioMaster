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
exports.SocialMediasService = void 0;
const common_1 = require("@nestjs/common");
const social_media_repository_1 = require("./social_media.repository");
let SocialMediasService = class SocialMediasService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    create(createSocialMediaDto) {
        try {
            return this.repository.create(createSocialMediaDto);
        }
        catch (error) {
            throw new common_1.BadRequestException("Verify your body");
        }
    }
    findAll() {
        return this.repository.findAll();
    }
    findOne(id) {
        return this.repository.findOne(id);
    }
    update(id, updateSocialMediaDto) {
        return this.repository.update(id, updateSocialMediaDto);
    }
    remove(id) {
        return this.repository.remove(id);
    }
};
exports.SocialMediasService = SocialMediasService;
exports.SocialMediasService = SocialMediasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [social_media_repository_1.SocialMediasRepository])
], SocialMediasService);
//# sourceMappingURL=social_media.service.js.map