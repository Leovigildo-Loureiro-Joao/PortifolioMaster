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
import { SkillsService } from './skills.service';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';


@Controller('skills')
export class SkillsController {
  constructor(private readonly service: SkillsService) {}

  @UseGuards(JWTGuards, UsersGuards, ContentWriteGuards)
  @Post()
  create(@Body() createSkillDto: CreateSkillDto) {
    return this.service.create(createSkillDto);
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
    @Body() updateSkillDto: UpdateSkillDto,
  ) {
    return this.service.update(id, updateSkillDto);
  }

  @UseGuards(JWTGuards, UsersGuards, ContentDeleteGuards)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
