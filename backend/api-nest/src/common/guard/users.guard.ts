import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";

@Injectable()
export class UsersGuards implements CanActivate {


    async canActivate(ctx: ExecutionContext): Promise<boolean> {
        const user = ctx.switchToHttp().getRequest().user;
        if (!user) return false;
        const active = typeof user?.active === 'boolean'
        ? user.active : user?.active;
        if (!active)
            throw new ForbiddenException("Only active users");
        return true;
    }
}
