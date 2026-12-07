import { IsString, MinLength } from 'class-validator';

export class UpdateUserPasswordDto {
  @IsString()
  @MinLength(12, {
    message: 'A nova senha deve ter pelo menos 12 caracteres.',
  })
  newPassword!: string;
}
