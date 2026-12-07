import { CanActivate, ExecutionContext } from "@nestjs/common";
export declare class UsersGuards implements CanActivate {
    canActivate(ctx: ExecutionContext): Promise<boolean>;
}
