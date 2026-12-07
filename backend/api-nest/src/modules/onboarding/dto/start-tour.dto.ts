import { IsNotEmpty, IsString } from 'class-validator';

export class StartTourDto {
  @IsNotEmpty()
  @IsString()
  tourId!: string;
}
