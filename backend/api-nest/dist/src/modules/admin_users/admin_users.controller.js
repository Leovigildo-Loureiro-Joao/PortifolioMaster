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
exports.AdminUsersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorator_1 = require("../../common/decorator");
const guard_1 = require("../../common/guard");
const update_user_password_dto_1 = require("./dto/update-user-password.dto");
const update_user_role_dto_1 = require("./dto/update-user-role.dto");
const admin_users_repository_1 = require("./admin_users.repository");
let AdminUsersController = class AdminUsersController {
    adminUserRepository;
    constructor(adminUserRepository) {
        this.adminUserRepository = adminUserRepository;
    }
    listUsers() {
        return this.adminUserRepository.listUsers();
    }
    async updatePassword(id, dto, currentUser) {
        if (id === currentUser.id) {
            throw new common_1.ForbiddenException('Use the email confirmation code to reset your own password.');
        }
        await this.adminUserRepository.updatePassword(id, dto.newPassword);
        return { message: 'User password updated successfully.' };
    }
    async updateRole(id, dto, currentUser) {
        if (id === currentUser.id) {
            throw new common_1.ForbiddenException('You cannot change your own administrator role.');
        }
        await this.adminUserRepository.updateRole(id, dto.role);
        return { message: 'User role updated successfully.' };
    }
};
exports.AdminUsersController = AdminUsersController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List users without exposing credentials' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminUsersController.prototype, "listUsers", null);
__decorate([
    (0, common_1.Patch)(':id/password'),
    (0, swagger_1.ApiOperation)({ summary: 'Change another user password as an administrator' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_user_password_dto_1.UpdateUserPasswordDto, Object]),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "updatePassword", null);
__decorate([
    (0, common_1.Patch)(':id/role'),
    (0, swagger_1.ApiOperation)({ summary: 'Assign a content role to a user as an administrator' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_user_role_dto_1.UpdateUserRoleDto, Object]),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "updateRole", null);
exports.AdminUsersController = AdminUsersController = __decorate([
    (0, swagger_1.ApiTags)('Admin users'),
    (0, swagger_1.ApiBearerAuth)('JWT_AUTH'),
    (0, common_1.UseGuards)(guard_1.JWTGuards, guard_1.UsersGuards, guard_1.AdminGuards),
    (0, common_1.Controller)('admin/users'),
    __metadata("design:paramtypes", [admin_users_repository_1.AdminUserRepository])
], AdminUsersController);
//# sourceMappingURL=admin_users.controller.js.map