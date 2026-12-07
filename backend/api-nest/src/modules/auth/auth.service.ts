import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as argon from 'argon2';
import { Prisma } from 'generated/prisma/client';
import {
  AuthSingInDto,
  AuthSingUpDto,
  CompletePasswordResetDto,
  LinkGoogleDto,
  RequestPasswordResetDto,
} from './dto';
import { GoogleService } from './google.service';
import { AdminUserRepository } from '../admin_users/admin_users.repository';
import { SavedTokensService } from './saved.service';

interface TokenPayload {
  sub: string;
  email: string;
  role: string;
  type: 'access' | 'refresh';
}

@Injectable()
export class AuthService {
  constructor(
    private config: ConfigService,
    private jwtService: JwtService,
    private googleService: GoogleService,
    private savedTokenService: SavedTokensService,
    private adminUserRepository: AdminUserRepository,
  ) {}

  public async sing_up(dto: AuthSingUpDto) {
    try {

      const other = await this.adminUserRepository.findByEmail(dto.email);
      var userId="";
      if(other!=null){
        userId=other!.id
      }else{
        const user = await this.adminUserRepository.create(dto);
        userId=user!.id  
      }
      const link = await this.savedTokenService.create(
        userId,
        'EMAIL_CONFIRMATION',
      );
      await this.sendEmail({
        recipient: dto.email,
        link,
        name: dto.nome,
      });

      return {
        message: 'Enviamos um link de confirmação para o seu email.',
      };

    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ForbiddenException('Credentials taken');
      }
      throw error;
    }
  }

  public async sing_in(dto: AuthSingInDto) {
    const user = await this.adminUserRepository.findByEmail(dto.email);

    if (!user || !user.password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.active) {
      throw new UnauthorizedException('Confirme seu email antes de entrar.');
    }

    const passwordMatches = await argon.verify(user.password, dto.password);

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.issueTokens(user);
  }

  public async refreshSing(authorization?: string, refreshToken?: string) {
    const token =
      refreshToken ?? authorization?.replace(/^Bearer\s+/i, '').trim();

    if (!token) {
      throw new UnauthorizedException('Refresh token is required');
    }

    let payload: TokenPayload;

    try {
      payload = await this.jwtService.verifyAsync<TokenPayload>(token, {
        secret: this.refreshSecret,
      });
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }

    if (payload.type !== 'refresh') {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const user = await this.adminUserRepository.findById(payload.sub);

    if (!user) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    return this.issueTokens(user);
  }

  public async googleLogin(idToken: string) {
    const googleUser = await this.googleService.verify(idToken);

    let user = await this.adminUserRepository.findByGoogleId(googleUser.sub);

    if (!user) {
      user = await this.adminUserRepository.findByEmail(googleUser.email);

      if (!user) {
        throw new ForbiddenException('Google account not registered');
      }

      if (user.google_id && user.google_id !== googleUser.sub) {
        throw new ForbiddenException(
          'Google account already linked to another user',
        );
      }
      user = await this.adminUserRepository.linkGoogle(
        user.id,
        googleUser.sub,
      );
    }

    if (!user.active) {
      throw new UnauthorizedException('Confirme seu email antes de entrar.');
    }

    return this.issueTokens(user);
  }

  public async linkGoogle(dto: LinkGoogleDto, userId?: string) {
    const googleUser = await this.googleService.verify(dto.id_token);

    if (googleUser.email.toLowerCase() !== dto.email.toLowerCase()) {
      throw new ForbiddenException('Google email does not match');
    }

    const user = userId
      ? await this.adminUserRepository.findById(userId)
      : await this.adminUserRepository.findByEmail(dto.email);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.email.toLowerCase() !== googleUser.email.toLowerCase()) {
      throw new ForbiddenException('Google email does not match');
    }

    const linkedUser = await this.adminUserRepository.findByGoogleId(
      googleUser.sub,
    );

    if (linkedUser && linkedUser.id !== user.id) {
      throw new ForbiddenException(
        'Google account already linked to another user',
      );
    }

    await this.adminUserRepository.linkGoogle(user.id, googleUser.sub);

    return { message: 'Google account linked successfully' };
  }

  public async sendTestEmail(email: string) {
    return this.googleService.testeSend(email);
  }

  public async sendEmail({ recipient, link, name }: { recipient: string; link: string; name?: string }) {
    return this.googleService.sendConfirmationEmail({ recipient, link, name });
  }

  public async confirmEmail(token: string) {
    return this.savedTokenService.verifyEmailConfirmationCreateAccount(token);
  }

  public async requestPasswordReset(dto: RequestPasswordResetDto) {
    const user = await this.adminUserRepository.findByEmail(dto.email);
    const isAdmin =
      user?.role === 'admin' || user?.role === 'administrador';

    if (user && isAdmin && user.active) {
      const code = await this.savedTokenService.createPasswordResetCode(
        user.id,
      );
      await this.googleService.sendPasswordResetCode({
        recipient: user.email,
        code,
        name: user.name ?? user.email,
      });
    }

    return {
      message:
        'Se a conta puder recuperar a senha, enviaremos um código para o email cadastrado.',
    };
  }

  public async completePasswordReset(dto: CompletePasswordResetDto) {
    const user = await this.adminUserRepository.findByEmail(dto.email);
    const isAdmin =
      user?.role === 'admin' || user?.role === 'administrador';

    if (!user || !isAdmin || !user.active) {
      throw new UnauthorizedException('Código inválido ou expirado.');
    }

    const passwordHash = await argon.hash(dto.newPassword);
    await this.savedTokenService.resetPasswordWithCode(
      user.id,
      dto.code,
      passwordHash,
    );

    return { message: 'Senha redefinida com sucesso.' };
  }

  private async issueTokens(user: {
    id: string;
    email: string;
    name: string | null;
    role: string;
    google_id: string | null;
  }) {
    const payload: Omit<TokenPayload, 'type'> = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const [token, refresh_token] = await Promise.all([
      this.jwtService.signAsync(
        { ...payload, type: 'access' },
        {
          secret: this.accessSecret,
          expiresIn: (this.config.get<string>('JWT_EXPIRES_IN') ??
            '15m') as never,
        },
      ),
      this.jwtService.signAsync(
        { ...payload, type: 'refresh' },
        {
          secret: this.refreshSecret,
          expiresIn: (this.config.get<string>('JWT_REFRESH_EXPIRES_IN') ??
            '7d') as never,
        },
      ),
    ]);

    return {
      token,
      refresh_token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        google_id: user.google_id,
      },
    };
  }

  private get accessSecret(): string {
    return this.config.getOrThrow<string>('JWT_SECRET');
  }

  private get refreshSecret(): string {
    return (
      this.config.get<string>('JWT_REFRESH') ?? this.accessSecret
    );
  }
}
