import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class UpdateProgressDto {
  @IsNotEmpty()
  @IsString()
  tourId!: string;

  @IsNotEmpty()
  @IsString()
  currentStepKey!: string;
}
