import { CanActivate, ExecutionContext } from "@nestjs/common";
export declare class AdminGuards implements CanActivate {
    canActivate(ctx: ExecutionContext): Promise<boolean>;
}
