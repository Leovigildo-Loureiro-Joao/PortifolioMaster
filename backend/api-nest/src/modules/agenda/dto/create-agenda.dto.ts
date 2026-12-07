import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateAgendaDto {
  @IsDateString()
  data!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(191)
  evento!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(191)
  tipo!: string;

  @IsString()
  @IsNotEmpty()
  descricao!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(191)
  local!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(191)
  status!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  link!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  imagem?: string;
}
