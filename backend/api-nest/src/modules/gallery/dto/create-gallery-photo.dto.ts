import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

/**
 * Foto que acompanha o scroll no site.
 * `slot` indica a posição na galeria (0 = foto principal; 1-5 = secções
 * Sobre, Percurso, Conquistas, Citações e Obra). Cada slot é único.
 */
export class CreateGalleryPhotoDto {
  @IsInt()
  @Min(0)
  @Max(20)
  slot!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  image_url!: string;

  /** Enquadramento (CSS object-position), ex.: "50% 25%". */
  @IsOptional()
  @IsString()
  @MaxLength(50)
  position?: string;
}
