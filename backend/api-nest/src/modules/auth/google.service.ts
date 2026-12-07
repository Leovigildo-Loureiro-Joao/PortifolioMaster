import { ForbiddenException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OAuth2Client} from 'google-auth-library';
import { google } from "googleapis";
import { buildConfirmationEmailTemplate } from './templates/confirmation-email.template';
import { buildPasswordResetEmailTemplate } from './templates/password-reset-email.template';
import { testEmailHtml, testEmailText } from './templates/test-email.template';

export interface GooglePayload {
  sub: string;
  email: string;
  email_verified: boolean;
  name: string;
  picture?: string;
}

export function buildTestEmailMimeMessage(recipient: string): string {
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
    testEmailText,
    '',
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    testEmailHtml,
    '',
    `--${boundary}--`,
  ].join('\r\n');
}

export function buildConfirmationEmailMimeMessage(
  recipient: string,
  confirmationUrl: string,
  name = 'Olá',
): string {
  const boundary = 'portfolio-jaqueline-confirmation-32219';
  const { html, text } = buildConfirmationEmailTemplate(
    confirmationUrl,
    name,
  );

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

export function buildPasswordResetMimeMessage(
  recipient: string,
  code: string,
  name = 'Olá',
): string {
  const boundary = 'portfolio-jaqueline-password-reset-32219';
  const { html, text } = buildPasswordResetEmailTemplate(code, name);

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

@Injectable()
export class GoogleService {
  private client: OAuth2Client;
  private clientId: string;
  private gmailRefreshToken: string;
  private gmail;

  constructor(private config: ConfigService) {
    this.clientId = this.config.getOrThrow<string>('GOOGLE_CLIENT_ID');
    this.gmailRefreshToken =
      this.config.getOrThrow<string>('GOOGLE_REFRESH_TOKEN');
    this.client = new google.auth.OAuth2(this.clientId,
      this.config.getOrThrow<string>('GOOGLE_CLIENT_SECRET'),
      this.config.getOrThrow<string>('GOOGLE_CALLBACK_URL')
    )
    this.gmail= google.gmail({ version: "v1", auth:this.client })
  }

  async verify(idToken: string): Promise<GooglePayload> {
    try {
      const ticket = await this.client.verifyIdToken({
        idToken,
        audience: this.clientId,
      });
      const payload = ticket.getPayload();
      if (!payload || !payload.sub || !payload.email) {
        throw new ForbiddenException('Invalid Google token');
      }
      if (payload.email_verified === false) {
        throw new ForbiddenException('Google email not verified');
      }
      return {
        sub: payload.sub,
        email: payload.email,
        email_verified: payload.email_verified ?? true,
        name: payload.name ?? payload.email,
        picture: payload.picture,
      };
    } catch (e: any) {
      if (e instanceof ForbiddenException) throw e;
      throw new ForbiddenException('Invalid Google token');
    }
  }

  encodeBase64Url(value) {
    return Buffer.from(value, "utf8").toString("base64url");
  }

  async sendConfirmationEmail({
    recipient,
    link,
    name,
  }: {
    recipient: string;
    link: string;
    name?: string;
  }) {
    this.client.setCredentials({
      refresh_token: this.gmailRefreshToken,
    })

    const mimeMessage = buildConfirmationEmailMimeMessage(
      recipient,
      link,
      name,
    );

    try {
      const result = await this.gmail.users.messages.send({
        userId: "me",
        requestBody: { raw: this.encodeBase64Url(mimeMessage) },
      });

      return { messageId: result.data.id };
    } catch (error) {

      throw new Error("Gmail API failed to send the confirmation email", {
        cause: error,
      });
    }
  }

  async sendPasswordResetCode({
    recipient,
    code,
    name,
  }: {
    recipient: string;
    code: string;
    name?: string;
  }) {
    this.client.setCredentials({
      refresh_token: this.gmailRefreshToken,
    });

    const mimeMessage = buildPasswordResetMimeMessage(
      recipient,
      code,
      name,
    );

    try {
      const result = await this.gmail.users.messages.send({
        userId: 'me',
        requestBody: { raw: this.encodeBase64Url(mimeMessage) },
      });

      return { messageId: result.data.id };
    } catch (error) {
      throw new Error('Gmail API failed to send the password reset code', {
        cause: error,
      });
    }
  }

    async testeSend(email: string) {
    this.client.setCredentials({
      refresh_token: this.gmailRefreshToken,
    })
    const recipient=email
    const mimeMessage = buildTestEmailMimeMessage(recipient);

    try {
      const result = await this.gmail.users.messages.send({
        userId: "me",
        requestBody: { raw: this.encodeBase64Url(mimeMessage) },
      });

      return { messageId: result.data.id };
    } catch (error) {

      throw new Error("Gmail API failed to send the confirmation email", {
        cause: error,
      });
    }
  }
}
