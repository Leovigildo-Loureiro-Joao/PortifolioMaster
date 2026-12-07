import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategy';
import { GoogleService } from './google.service';
import { AdminUserRepository } from 'src/modules/admin_users/admin_users.repository';
import { SavedTokensService } from './saved.service';
import { AdminBootstrapService } from './admin-bootstrap.service';


@Module({
  controllers: [AuthController],
  imports:[
    PrismaModule,
    JwtModule.register({}), 
  ],
  exports: [AuthService, GoogleService],
  providers: [
    AuthService,
    GoogleService,
    JwtStrategy,
    AdminUserRepository,
    SavedTokensService,
    AdminBootstrapService,
  ]
})
export class AuthModule {
    
}
