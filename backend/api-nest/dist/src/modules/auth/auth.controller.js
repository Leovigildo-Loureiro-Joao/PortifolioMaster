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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const auth_service_1 = require("./auth.service");
const dto_1 = require("./dto");
const guard_1 = require("../../common/guard");
const decorator_1 = require("../../common/decorator");
let AuthController = class AuthController {
    authservice;
    constructor(authservice) {
        this.authservice = authservice;
    }
    singin(dto) {
        return this.authservice.sing_in(dto);
    }
    createInitialAdmin(dto) {
        return this.authservice.createInitialAdmin(dto);
    }
    refresh(authorization, body) {
        return this.authservice.refreshSing(authorization, body?.refresh_token);
    }
    singupCliente(dto) {
        return this.authservice.sing_up(dto);
    }
    confirmEmail(dto) {
        return this.authservice.confirmEmail(dto.token);
    }
    requestPasswordReset(dto) {
        return this.authservice.requestPasswordReset(dto);
    }
    completePasswordReset(dto) {
        return this.authservice.completePasswordReset(dto);
    }
    google(dto) {
        return this.authservice.googleLogin(dto.id_token);
    }
    test(email) {
        return this.authservice.sendTestEmail(email);
    }
    linkGoogle(dto, user) {
        return this.authservice.linkGoogle(dto, user?.id);
    }
    async setup() {
        return await this.authservice.exitsAdmin();
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('/sing_in'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Authenticate an admin user' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns access and refresh tokens' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.AuthSingInDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "singin", null);
__decorate([
    (0, common_1.Post)('/admin/setup'),
    (0, swagger_1.ApiOperation)({
        summary: 'Create the first administrator when no administrator exists',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Sends an email confirmation link to the new administrator',
    }),
    (0, swagger_1.ApiResponse)({
        status: 409,
        description: 'An administrator already exists',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.CreateAdminDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "createInitialAdmin", null);
__decorate([
    (0, common_1.Post)('/refresh'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Generate a new access token from a refresh token' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns a new token pair' }),
    __param(0, (0, common_1.Headers)('authorization')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.RefreshTokenDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "refresh", null);
__decorate([
    (0, common_1.Post)('/sing_up'),
    (0, common_1.UseGuards)(guard_1.JWTGuards, guard_1.UsersGuards, guard_1.AdminGuards),
    (0, swagger_1.ApiBearerAuth)('JWT_AUTH'),
    (0, swagger_1.ApiOperation)({ summary: 'Create a user with a role as an administrator' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.AuthSingUpDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "singupCliente", null);
__decorate([
    (0, common_1.Post)('/confirm-email'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Confirm an email and activate the account' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'The account has been activated' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.ConfirmEmailDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "confirmEmail", null);
__decorate([
    (0, common_1.Post)('/password-reset/request'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Request a password reset code for an administrator',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.RequestPasswordResetDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "requestPasswordReset", null);
__decorate([
    (0, common_1.Post)('/password-reset/confirm'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Confirm the email code and reset an administrator password',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.CompletePasswordResetDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "completePasswordReset", null);
__decorate([
    (0, common_1.Post)('/google'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Sign in or create an account with Google' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.GoogleLoginDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "google", null);
__decorate([
    (0, common_1.Post)('/send-test/:email'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Send a test email' }),
    __param(0, (0, common_1.Param)('email')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "test", null);
__decorate([
    (0, common_1.Post)('/link-google'),
    (0, common_1.UseGuards)(guard_1.JWTGuards, guard_1.UsersGuards),
    (0, swagger_1.ApiBearerAuth)('JWT_AUTH'),
    (0, swagger_1.ApiOperation)({ summary: 'Link a Google account to the authenticated user' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.LinkGoogleDto, Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "linkGoogle", null);
__decorate([
    (0, common_1.Get)('/admin-exists'),
    (0, swagger_1.ApiOperation)({ summary: 'Route for could we know if exists admin in system' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "setup", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)('Auth'),
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map