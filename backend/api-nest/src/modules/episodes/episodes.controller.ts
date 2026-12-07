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
import {
  ContentDeleteGuards,
  ContentWriteGuards,
  JWTGuards,
  UsersGuards,
} from 'src/common/guard';
import { EpisodesService } from './episodes.service';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';

@Controller('episodes')
export class EpisodesController {
  constructor(private readonly service: EpisodesService) {}

  @UseGuards(JWTGuards, UsersGuards, ContentWriteGuards)
  @Post()
  create(@Body() createEpisodeDto: CreateEpisodeDto) {
    return this.service.create(createEpisodeDto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @UseGuards(JWTGuards, UsersGuards, ContentWriteGuards)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateEpisodeDto: UpdateEpisodeDto,
  ) {
    return this.service.update(id, updateEpisodeDto);
  }

  @UseGuards(JWTGuards, UsersGuards, ContentDeleteGuards)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
