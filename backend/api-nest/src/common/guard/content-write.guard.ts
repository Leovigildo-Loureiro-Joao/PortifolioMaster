import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

const CONTENT_WRITER_ROLES = new Set([
  'admin',
  'administrador',
  'manager',
  'editor',
  'user',
]);

@Injectable()
export class ContentWriteGuards implements CanActivate {
  canActivate(ctx: ExecutionContext): boolean {
    const user = ctx.switchToHttp().getRequest().user;
    const role =
      typeof user?.role === 'string' ? user.role : user?.papel?.codigo;

    if (!user?.active || !CONTENT_WRITER_ROLES.has(role)) {
      throw new ForbiddenException('You cannot edit content');
    }

    return true;
  }
}
