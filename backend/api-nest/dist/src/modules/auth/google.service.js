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
exports.GoogleService = void 0;
exports.buildTestEmailMimeMessage = buildTestEmailMimeMessage;
exports.buildConfirmationEmailMimeMessage = buildConfirmationEmailMimeMessage;
exports.buildPasswordResetMimeMessage = buildPasswordResetMimeMessage;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const googleapis_1 = require("googleapis");
const confirmation_email_template_1 = require("./templates/confirmation-email.template");
const password_reset_email_template_1 = require("./templates/password-reset-email.template");
const test_email_template_1 = require("./templates/test-email.template");
function buildTestEmailMimeMessage(recipient) {
    const boundary = 'portfolio-jaqueline-32219';
    return [
        'From: Example App <no-reply@example.com>',
        `To: ${recipient}`,
        'Subject: Teste de email | Portfolio Jaqueline Ngulo',
        'MIME-Version: 1.0',
        `Content-Type: multipart/alternative; boundary="${boundary}"`,
        '',
        `--${boundary}`,
        'Content-Type: text/plain; charset="UTF-8"',
        'Content-Transfer-Encoding: 8bit',
        '',
        test_email_template_1.testEmailText,
        '',
        `--${boundary}`,
        'Content-Type: text/html; charset="UTF-8"',
        'Content-Transfer-Encoding: 8bit',
        '',
        test_email_template_1.testEmailHtml,
        '',
        `--${boundary}--`,
    ].join('\r\n');
}
function buildConfirmationEmailMimeMessage(recipient, confirmationUrl, name = 'Olá') {
    const boundary = 'portfolio-jaqueline-confirmation-32219';
    const { html, text } = (0, confirmation_email_template_1.buildConfirmationEmailTemplate)(confirmationUrl, name);
    return [
        'From: Example App <no-reply@example.com>',
        `To: ${recipient}`,
        'Subject: Confirme seu email | Portfolio Jaqueline Ngulo',
        'MIME-Version: 1.0',
        `Content-Type: multipart/alternative; boundary="${boundary}"`,
        '',
        `--${boundary}`,
        'Content-Type: text/plain; charset="UTF-8"',
        'Content-Transfer-Encoding: 8bit',
        '',
        text,
        '',
        `--${boundary}`,
        'Content-Type: text/html; charset="UTF-8"',
        'Content-Transfer-Encoding: 8bit',
        '',
        html,
        '',
        `--${boundary}--`,
    ].join('\r\n');
}
function buildPasswordResetMimeMessage(recipient, code, name = 'Olá') {
    const boundary = 'portfolio-jaqueline-password-reset-32219';
    const { html, text } = (0, password_reset_email_template_1.buildPasswordResetEmailTemplate)(code, name);
    return [
        'From: Example App <no-reply@example.com>',
        `To: ${recipient}`,
        'Subject: Código para redefinir sua senha | Portfolio Jaqueline Ngulo',
        'MIME-Version: 1.0',
        `Content-Type: multipart/alternative; boundary="${boundary}"`,
        '',
        `--${boundary}`,
        'Content-Type: text/plain; charset="UTF-8"',
        'Content-Transfer-Encoding: 8bit',
        '',
        text,
        '',
        `--${boundary}`,
        'Content-Type: text/html; charset="UTF-8"',
        'Content-Transfer-Encoding: 8bit',
        '',
        html,
        '',
        `--${boundary}--`,
    ].join('\r\n');
}
let GoogleService = class GoogleService {
    config;
    client;
    clientId;
    gmailRefreshToken;
    gmail;
    constructor(config) {
        this.config = config;
        this.clientId = this.config.getOrThrow('GOOGLE_CLIENT_ID');
        this.gmailRefreshToken =
            this.config.getOrThrow('GOOGLE_REFRESH_TOKEN');
        this.client = new googleapis_1.google.auth.OAuth2(this.clientId, this.config.getOrThrow('GOOGLE_CLIENT_SECRET'), this.config.getOrThrow('GOOGLE_CALLBACK_URL'));
        this.gmail = googleapis_1.google.gmail({ version: "v1", auth: this.client });
    }
    async verify(idToken) {
        try {
            const ticket = await this.client.verifyIdToken({
                idToken,
                audience: this.clientId,
            });
            const payload = ticket.getPayload();
            if (!payload || !payload.sub || !payload.email) {
                throw new common_1.ForbiddenException('Invalid Google token');
            }
            if (payload.email_verified === false) {
                throw new common_1.ForbiddenException('Google email not verified');
            }
            return {
                sub: payload.sub,
                email: payload.email,
                email_verified: payload.email_verified ?? true,
                name: payload.name ?? payload.email,
                picture: payload.picture,
            };
        }
        catch (e) {
            if (e instanceof common_1.ForbiddenException)
                throw e;
            throw new common_1.ForbiddenException('Invalid Google token');
        }
    }
    encodeBase64Url(value) {
        return Buffer.from(value, "utf8").toString("base64url");
    }
    async sendConfirmationEmail({ recipient, link, name, }) {
        this.client.setCredentials({
            refresh_token: this.gmailRefreshToken,
        });
        const mimeMessage = buildConfirmationEmailMimeMessage(recipient, link, name);
        try {
            const result = await this.gmail.users.messages.send({
                userId: "me",
                requestBody: { raw: this.encodeBase64Url(mimeMessage) },
            });
            return { messageId: result.data.id };
        }
        catch (error) {
            throw new Error("Gmail API failed to send the confirmation email", {
                cause: error,
            });
        }
    }
    async sendPasswordResetCode({ recipient, code, name, }) {
        this.client.setCredentials({
            refresh_token: this.gmailRefreshToken,
        });
        const mimeMessage = buildPasswordResetMimeMessage(recipient, code, name);
        try {
            const result = await this.gmail.users.messages.send({
                userId: 'me',
                requestBody: { raw: this.encodeBase64Url(mimeMessage) },
            });
            return { messageId: result.data.id };
        }
        catch (error) {
            throw new Error('Gmail API failed to send the password reset code', {
                cause: error,
            });
        }
    }
    async testeSend(email) {
        this.client.setCredentials({
            refresh_token: this.gmailRefreshToken,
        });
        const recipient = email;
        const mimeMessage = buildTestEmailMimeMessage(recipient);
        try {
            const result = await this.gmail.users.messages.send({
                userId: "me",
                requestBody: { raw: this.encodeBase64Url(mimeMessage) },
            });
            return { messageId: result.data.id };
        }
        catch (error) {
            throw new Error("Gmail API failed to send the confirmation email", {
                cause: error,
            });
        }
    }
};
exports.GoogleService = GoogleService;
exports.GoogleService = GoogleService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], GoogleService);
//# sourceMappingURL=google.service.js.map