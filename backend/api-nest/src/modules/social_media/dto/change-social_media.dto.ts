import { IsNotEmpty, IsString } from "class-validator"

export class ChangeSocialMediaDto {
  @IsString()
  @IsNotEmpty()
  platform!:    string
  @IsString()
  @IsNotEmpty()
  profile_url!: string   
  @IsString()
  @IsNotEmpty()
  icon_name!:   string
}
