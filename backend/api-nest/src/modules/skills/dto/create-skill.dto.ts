import { IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class CreateSkillDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  // Percentagem de domínio (0-100). @IsDecimal só aceitava texto,
  // o que fazia o Prisma rejeitar o valor; agora é um número.
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  percentage?: number;
}
