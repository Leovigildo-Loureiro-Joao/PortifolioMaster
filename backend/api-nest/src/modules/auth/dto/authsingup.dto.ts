import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { AuthSingInDto } from './authsingin.dto';

export class AuthSingUpDto extends AuthSingInDto {
  @IsNotEmpty()
  @IsString()
  nome!: string;

  @IsOptional()
  @IsString()
  @IsIn(['manager', 'editor', 'user'])
  role?: string;
}
