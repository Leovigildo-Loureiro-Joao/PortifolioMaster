import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

const CONTENT_DELETE_ROLES = new Set([
  'admin',
  'administrador',
  'manager',
]);

@Injectable()
export class ContentDeleteGuards implements CanActivate {
  canActivate(ctx: ExecutionContext): boolean {
    const user = ctx.switchToHttp().getRequest().user;
    const role =
      typeof user?.role === 'string' ? user.role : user?.papel?.codigo;

    if (!user?.active || !CONTENT_DELETE_ROLES.has(role)) {
      throw new ForbiddenException(
        'Only managers and administrators can delete content',
      );
    }

    return true;
  }
}
