import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class RefreshTokenDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  refresh_token?: string;
}
