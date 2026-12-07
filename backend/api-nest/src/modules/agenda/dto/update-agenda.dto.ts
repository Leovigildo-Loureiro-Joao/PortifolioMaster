import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class UpdateAgendaDto {
  @IsOptional()
  @IsDateString()
  data?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(191)
  evento?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(191)
  tipo?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  descricao?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(191)
  local?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(191)
  status?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  link?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  imagem?: string;
}
