"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentWriteGuards = void 0;
const common_1 = require("@nestjs/common");
const CONTENT_WRITER_ROLES = new Set([
    'admin',
    'administrador',
    'manager',
    'editor',
    'user',
]);
let ContentWriteGuards = class ContentWriteGuards {
    canActivate(ctx) {
        const user = ctx.switchToHttp().getRequest().user;
        const role = typeof user?.role === 'string' ? user.role : user?.papel?.codigo;
        if (!user?.active || !CONTENT_WRITER_ROLES.has(role)) {
            throw new common_1.ForbiddenException('You cannot edit content');
        }
        return true;
    }
};
exports.ContentWriteGuards = ContentWriteGuards;
exports.ContentWriteGuards = ContentWriteGuards = __decorate([
    (0, common_1.Injectable)()
], ContentWriteGuards);
//# sourceMappingURL=content-write.guard.js.map