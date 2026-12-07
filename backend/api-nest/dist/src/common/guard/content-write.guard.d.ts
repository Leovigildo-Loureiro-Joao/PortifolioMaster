import { CanActivate, ExecutionContext } from '@nestjs/common';
export declare class ContentWriteGuards implements CanActivate {
    canActivate(ctx: ExecutionContext): boolean;
}
