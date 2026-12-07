import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from 'src/common/decorator';
import { AdminGuards, JWTGuards, UsersGuards } from 'src/common/guard';
import { UpdateUserPasswordDto } from './dto/update-user-password.dto';
import { UpdateUserRoleDto } from './dto/update-user-role.dto';
import { AdminUsersService } from './admin_users.service';

@ApiTags('Admin users')
@ApiBearerAuth('JWT_AUTH')
@UseGuards(JWTGuards, UsersGuards, AdminGuards)
@Controller('admin/users')
export class AdminUsersController {
  constructor(private readonly adminUsersService: AdminUsersService) {}

  @Get()
  @ApiOperation({ summary: 'List users without exposing credentials' })
  listUsers() {
    return this.adminUsersService.listUsers();
  }

  @Patch(':id/password')
  @ApiOperation({ summary: 'Change another user password as an administrator' })
  async updatePassword(
    @Param('id') id: string,
    @Body() dto: UpdateUserPasswordDto,
    @CurrentUser() currentUser: { id: string },
  ) {
    await this.adminUsersService.updatePassword(
      id,
      dto.newPassword,
      currentUser.id,
    );
    return { message: 'User password updated successfully.' };
  }

  @Patch(':id/role')
  @ApiOperation({ summary: 'Assign a content role to a user as an administrator' })
  async updateRole(
    @Param('id') id: string,
    @Body() dto: UpdateUserRoleDto,
    @CurrentUser() currentUser: { id: string },
  ) {
    await this.adminUsersService.updateRole(id, dto.role, currentUser.id);
    return { message: 'User role updated successfully.' };
  }
}
