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
exports.UploadsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const guard_1 = require("../../common/guard");
const uploads_service_1 = require("./uploads.service");
const uploads_storage_1 = require("./uploads.storage");
const fileBodySchema = {
    schema: {
        type: 'object',
        properties: {
            file: {
                type: 'string',
                format: 'binary',
            },
        },
    },
};
let UploadsController = class UploadsController {
    service;
    constructor(service) {
        this.service = service;
    }
    uploadArticleCover(file, request) {
        return this.service.buildResponse(file, 'articles', request);
    }
    uploadNewsCover(file, request) {
        return this.service.buildResponse(file, 'news', request);
    }
    uploadEpisodeCover(file, request) {
        return this.service.buildResponse(file, 'episodes', request);
    }
    uploadProfilePhoto(file, request) {
        return this.service.buildResponse(file, 'profile', request);
    }
    uploadAgendaImage(file, request) {
        return this.service.buildResponse(file, 'agenda', request);
    }
};
exports.UploadsController = UploadsController;
__decorate([
    (0, common_1.Post)('articles'),
    (0, swagger_1.ApiOperation)({ summary: 'Upload an article cover image' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)(fileBodySchema),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', (0, uploads_storage_1.createImageUploadOptions)('articles'))),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], UploadsController.prototype, "uploadArticleCover", null);
__decorate([
    (0, common_1.Post)('news'),
    (0, swagger_1.ApiOperation)({ summary: 'Upload a news cover image' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)(fileBodySchema),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', (0, uploads_storage_1.createImageUploadOptions)('news'))),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], UploadsController.prototype, "uploadNewsCover", null);
__decorate([
    (0, common_1.Post)('episodes'),
    (0, swagger_1.ApiOperation)({ summary: 'Upload an episode/podcast cover image' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)(fileBodySchema),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', (0, uploads_storage_1.createImageUploadOptions)('episodes'))),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], UploadsController.prototype, "uploadEpisodeCover", null);
__decorate([
    (0, common_1.Post)('profile'),
    (0, swagger_1.ApiOperation)({
        summary: 'Upload a profile photo (Hero and scroll gallery)',
    }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)(fileBodySchema),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', (0, uploads_storage_1.createImageUploadOptions)('profile'))),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], UploadsController.prototype, "uploadProfilePhoto", null);
__decorate([
    (0, common_1.Post)('agenda'),
    (0, swagger_1.ApiOperation)({ summary: 'Upload an agenda event image' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)(fileBodySchema),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', (0, uploads_storage_1.createImageUploadOptions)('agenda'))),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], UploadsController.prototype, "uploadAgendaImage", null);
exports.UploadsController = UploadsController = __decorate([
    (0, swagger_1.ApiTags)('Uploads'),
    (0, swagger_1.ApiBearerAuth)('JWT_AUTH'),
    (0, common_1.UseGuards)(guard_1.JWTGuards, guard_1.UsersGuards, guard_1.ContentWriteGuards),
    (0, common_1.Controller)('uploads'),
    __metadata("design:paramtypes", [uploads_service_1.UploadsService])
], UploadsController);
//# sourceMappingURL=uploads.controller.js.map