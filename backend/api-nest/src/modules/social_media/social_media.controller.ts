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
import { SocialMediasService } from './social_media.service';
import { ChangeSocialMediaDto } from './dto/change-social_media.dto';
import {
  ContentDeleteGuards,
  ContentWriteGuards,
  JWTGuards,
  UsersGuards,
} from 'src/common/guard';


@Controller('social_medias')
export class SocialMediasController {
  constructor(private readonly sService: SocialMediasService) {}

  @UseGuards(JWTGuards, UsersGuards, ContentWriteGuards)
  @Post()
  create(@Body() createSocialMediaDto: ChangeSocialMediaDto) {
    return this.sService.create(createSocialMediaDto);
  }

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
    @Body() updateSocialMediaDto: ChangeSocialMediaDto,
  ) {
    return this.sService.update(id, updateSocialMediaDto);
  }

  @UseGuards(JWTGuards, UsersGuards, ContentDeleteGuards)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sService.remove(id);
  }
}
