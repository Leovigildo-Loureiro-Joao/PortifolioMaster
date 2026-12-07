import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ProfilesService } from './profile.service';
import { ChangeProfileDto } from './dto/change-profile.dto';
import {
  ContentDeleteGuards,
  ContentWriteGuards,
  JWTGuards,
  UsersGuards,
} from 'src/common/guard';

@Controller('profile')
export class ProfilesController {
  constructor(
    private readonly sService: ProfilesService,
  ) {}

  @UseGuards(JWTGuards, UsersGuards, ContentWriteGuards)
  @Post()
  create(@Body() createProfileDto: ChangeProfileDto) {
    return this.sService.create(createProfileDto);
  }

  // Leitura pública: o site precisa do perfil para renderizar o portfólio.
  @Get()
  findAll() {
    return this.sService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sService.findOne(id);
  }

  @UseGuards(JWTGuards, UsersGuards, ContentWriteGuards)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateProfileDto: ChangeProfileDto,
  ) {
    return this.sService.update(id, updateProfileDto);
  }

  @UseGuards(JWTGuards, UsersGuards, ContentDeleteGuards)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sService.remove(id);
  }
}
