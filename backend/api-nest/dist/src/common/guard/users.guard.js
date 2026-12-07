"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersGuards = void 0;
const common_1 = require("@nestjs/common");
let UsersGuards = class UsersGuards {
    async canActivate(ctx) {
        const user = ctx.switchToHttp().getRequest().user;
        if (!user)
            return false;
        const active = typeof user?.active === 'boolean'
            ? user.active : user?.active;
        if (!active)
            throw new common_1.ForbiddenException("Only active users");
        return true;
    }
};
exports.UsersGuards = UsersGuards;
exports.UsersGuards = UsersGuards = __decorate([
    (0, common_1.Injectable)()
], UsersGuards);
//# sourceMappingURL=users.guard.js.map