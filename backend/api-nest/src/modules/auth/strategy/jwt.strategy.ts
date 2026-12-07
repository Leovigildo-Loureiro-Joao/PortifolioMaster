import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {PassportStrategy} from '@nestjs/passport'
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from 'src/modules/prisma/prisma.service';


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy,'jwt'){
   
    constructor(config:ConfigService,private prisma:PrismaService) {
        super({
            secretOrKey:config.getOrThrow("JWT_SECRET"),
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        });
    }

     async validate(payload: {sub: string,email:string,type?:string}) {
         if (payload.type === 'refresh') {
             throw new UnauthorizedException('Invalid token type');
         }

         const user = await this.prisma.adminUser.findUnique(
            {
                where: {
                    id:payload.sub
                }
            }
        )

        if (!user) {
            throw new UnauthorizedException('User not found');
        }

        return user;
    }

}