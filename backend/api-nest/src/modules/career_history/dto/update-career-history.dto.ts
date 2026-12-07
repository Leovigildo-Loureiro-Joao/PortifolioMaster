import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateCareerHistoryDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  role?: string;

  @IsOptional()
  @IsString()
  company?: string;

  @IsOptional()
  @IsString()
  period?: string;

  @IsOptional()
  @IsString()
  description?: string;
}
