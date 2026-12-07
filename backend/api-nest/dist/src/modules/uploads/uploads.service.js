"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadsService = void 0;
const common_1 = require("@nestjs/common");
const cloudinary_1 = require("./cloudinary");
let UploadsService = class UploadsService {
    async buildResponse(file, folder, request) {
        if (!file) {
            throw new common_1.BadRequestException('File is required');
        }
        const cloudinary = (0, cloudinary_1.getCloudinaryConfig)();
        if (cloudinary) {
            const result = await (0, cloudinary_1.uploadToCloudinary)(cloudinary, file, folder);
            return {
                filename: result.public_id,
                original_name: file.originalname,
                mimetype: file.mimetype,
                size: result.bytes ?? file.size,
                path: result.secure_url,
                url: result.secure_url,
                storage: 'cloudinary',
            };
        }
        const path = `/uploads/${folder}/${file.filename}`;
        const baseUrl = `${request.protocol}://${request.get('host')}`;
        return {
            filename: file.filename,
            original_name: file.originalname,
            mimetype: file.mimetype,
            size: file.size,
            path,
            url: `${baseUrl}${path}`,
            storage: 'local',
        };
    }
};
exports.UploadsService = UploadsService;
exports.UploadsService = UploadsService = __decorate([
    (0, common_1.Injectable)()
], UploadsService);
//# sourceMappingURL=uploads.service.js.map