import { IsIn, IsString } from 'class-validator';

export class UpdateUserRoleDto {
  @IsString()
  @IsIn(['manager', 'editor', 'user'])
  role!: string;
}
