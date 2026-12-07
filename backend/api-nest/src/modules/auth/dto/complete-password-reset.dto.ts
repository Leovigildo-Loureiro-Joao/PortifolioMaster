import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';

export class CompletePasswordResetDto {
  @IsEmail()
  @IsNotEmpty()
  @IsString()
  email!: string;

  @IsString()
  @Matches(/^\d{8}$/, { message: 'O código deve conter 8 dígitos.' })
  code!: string;

  @IsString()
  @MinLength(12, {
    message: 'A nova senha deve ter pelo menos 12 caracteres.',
  })
  newPassword!: string;
}
