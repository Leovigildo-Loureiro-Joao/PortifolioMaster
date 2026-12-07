import {
  Body,
  Controller,
  Headers,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { GoogleService} from './google.service';
import {
  AuthSingInDto,
  AuthSingUpDto,
  CompletePasswordResetDto,
  ConfirmEmailDto,
  GoogleLoginDto,
  LinkGoogleDto,
  RequestPasswordResetDto,
  RefreshTokenDto,
} from './dto';
import { AdminGuards, JWTGuards, UsersGuards } from 'src/common/guard';
import { CurrentUser } from 'src/common/decorator';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private authservice: AuthService
  ) {}

  @Post('/sing_in')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Authenticate an admin user' })
  @ApiResponse({ status: 200, description: 'Returns access and refresh tokens' })
  public singin(@Body() dto: AuthSingInDto) {
    return this.authservice.sing_in(dto);
  }

  @Post('/refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Generate a new access token from a refresh token' })
  @ApiResponse({ status: 200, description: 'Returns a new token pair' })
  public refresh(
    @Headers('authorization') authorization: string | undefined,
    @Body() body: RefreshTokenDto,
  ) {
    return this.authservice.refreshSing(authorization, body?.refresh_token);
  }

  @Post('/sing_up')
  @UseGuards(JWTGuards, UsersGuards, AdminGuards)
  @ApiBearerAuth('JWT_AUTH')
  @ApiOperation({ summary: 'Create a user with a role as an administrator' })
  public singupCliente(@Body() dto: AuthSingUpDto) {
    return this.authservice.sing_up(dto);
  }

  @Post('/confirm-email')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Confirm an email and activate the account' })
  @ApiResponse({ status: 200, description: 'The account has been activated' })
  public confirmEmail(@Body() dto: ConfirmEmailDto) {
    return this.authservice.confirmEmail(dto.token);
  }

  @Post('/password-reset/request')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Request a password reset code for an administrator',
  })
  public requestPasswordReset(@Body() dto: RequestPasswordResetDto) {
    return this.authservice.requestPasswordReset(dto);
  }

  @Post('/password-reset/confirm')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Confirm the email code and reset an administrator password',
  })
  public completePasswordReset(@Body() dto: CompletePasswordResetDto) {
    return this.authservice.completePasswordReset(dto);
  }

  @Post('/google')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sign in or create an account with Google' })
  public google(@Body() dto: GoogleLoginDto) {
    return this.authservice.googleLogin(dto.id_token);
  }

  @Post('/send-test/:email')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Send a test email' })
  public test(@Param('email') email: string) {
    return this.authservice.sendTestEmail(email);
  }

  @Post('/link-google')
  @UseGuards(JWTGuards,UsersGuards)
  @ApiBearerAuth('JWT_AUTH')
  @ApiOperation({ summary: 'Link a Google account to the authenticated user' })
  public linkGoogle(
    @Body() dto: LinkGoogleDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.authservice.linkGoogle(dto, user?.id);
  }
}
