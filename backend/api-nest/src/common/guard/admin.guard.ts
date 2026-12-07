import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";

@Injectable()
export class AdminGuards implements CanActivate {


    async canActivate(ctx: ExecutionContext): Promise<boolean> {
        const user = ctx.switchToHttp().getRequest().user;
        if (!user) return false;
        const role = typeof user?.role === 'string'
        ? user.role : user?.papel?.codigo;

        const active = typeof user?.active === 'boolean'
        ? user.active : user?.active;
        if ((role !== 'admin' && role !== 'administrador') || !active)
            throw new ForbiddenException("Only administrators");
        return true;
    }
}
