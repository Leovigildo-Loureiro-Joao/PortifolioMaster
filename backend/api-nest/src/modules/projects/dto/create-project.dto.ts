import { Transform } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { ProjectType } from '../project-type.enum';

export class CreateProjectDto {
  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsString()
  @IsNotEmpty()
  mini_desc: string;

  @IsEnum(ProjectType)
  type: ProjectType;

  @IsString()
  @IsNotEmpty()
  desc: string;

  @IsString()
  @IsNotEmpty()
  obje: string;

  @IsString()
  @IsNotEmpty()
  lance: string;

  @IsString()
  @IsNotEmpty()
  abertura: string;

  @Transform(({ value }) => {
    if (typeof value !== 'string') return value;
    if (!value.trim()) return undefined;
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tecno?: string[];

  @IsString()
  @IsNotEmpty()
  link: string;
}