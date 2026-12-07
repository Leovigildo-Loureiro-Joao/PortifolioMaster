import { IsInt, IsOptional, IsString, MaxLength, Min } from "class-validator";

export class ChangeProfileDto {
    @IsOptional()
    @IsString()
    tagline?: string;
    @IsOptional()
    @IsString()
    title?: string;
    @IsOptional()
    @IsString()
    quote?: string;
    @IsOptional()
    @IsString()
    bio?: string;
    @IsOptional()
    @IsString()
    bio_description?: string;
    @IsOptional()
    @IsString()
    location?: string;
    @IsOptional()
    @IsInt()
    @Min(0)
    experience_years?: number;
    /** URL da foto principal do Hero (upload em POST /uploads/profile). */
    @IsOptional()
    @IsString()
    @MaxLength(500)
    photo_url?: string;
}
