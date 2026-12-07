"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentDeleteGuards = void 0;
const common_1 = require("@nestjs/common");
const CONTENT_DELETE_ROLES = new Set([
    'admin',
    'administrador',
    'manager',
]);
let ContentDeleteGuards = class ContentDeleteGuards {
    canActivate(ctx) {
        const user = ctx.switchToHttp().getRequest().user;
        const role = typeof user?.role === 'string' ? user.role : user?.papel?.codigo;
        if (!user?.active || !CONTENT_DELETE_ROLES.has(role)) {
            throw new common_1.ForbiddenException('Only managers and administrators can delete content');
        }
        return true;
    }
};
exports.ContentDeleteGuards = ContentDeleteGuards;
exports.ContentDeleteGuards = ContentDeleteGuards = __decorate([
    (0, common_1.Injectable)()
], ContentDeleteGuards);
//# sourceMappingURL=content-delete.guard.js.map