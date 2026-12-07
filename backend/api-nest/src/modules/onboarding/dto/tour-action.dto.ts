import { IsNotEmpty, IsString } from 'class-validator';

export class TourActionDto {
  @IsNotEmpty()
  @IsString()
  tourId!: string;
}
