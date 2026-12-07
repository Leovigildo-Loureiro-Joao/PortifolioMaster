"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MAX_UPLOAD_SIZE = void 0;
exports.createImageUploadOptions = createImageUploadOptions;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const fs_1 = require("fs");
const multer_1 = require("multer");
const path_1 = require("path");
const cloudinary_1 = require("./cloudinary");
const ALLOWED_MIME_TYPES = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
];
const MIME_EXTENSIONS = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'image/gif': '.gif',
};
exports.MAX_UPLOAD_SIZE = 5 * 1024 * 1024;
function createStorage(folder) {
    const disk = (0, multer_1.diskStorage)({
        destination: (_request, _file, callback) => {
            const destination = (0, path_1.join)(process.cwd(), 'uploads', folder);
            (0, fs_1.mkdirSync)(destination, { recursive: true });
            callback(null, destination);
        },
        filename: (_request, file, callback) => {
            const extension = MIME_EXTENSIONS[file.mimetype];
            callback(null, `${(0, crypto_1.randomUUID)()}${extension}`);
        },
    });
    const memory = (0, multer_1.memoryStorage)();
    const pick = () => ((0, cloudinary_1.isCloudinaryEnabled)() ? memory : disk);
    return {
        _handleFile: (request, file, callback) => pick()._handleFile(request, file, callback),
        _removeFile: (request, file, callback) => pick()._removeFile(request, file, callback),
    };
}
function createImageUploadOptions(folder) {
    return {
        storage: createStorage(folder),
        limits: {
            fileSize: exports.MAX_UPLOAD_SIZE,
        },
        fileFilter: (_request, file, callback) => {
            if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
                callback(new common_1.BadRequestException('Only JPEG, PNG, WEBP or GIF images are allowed'), false);
                return;
            }
            callback(null, true);
        },
    };
}
//# sourceMappingURL=uploads.storage.js.map