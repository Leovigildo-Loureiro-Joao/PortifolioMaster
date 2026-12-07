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
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@Controller('articles')
export class ArticlesController {
  constructor(
    private readonly service: ArticlesService,
  ) {}

  @UseGuards(JWTGuards, UsersGuards, ContentWriteGuards)
  @Post()
  create(@Body() createArticleDto: CreateArticleDto) {
    return this.service.create(createArticleDto);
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
    @Body() updateArticleDto: UpdateArticleDto,
  ) {
    return this.service.update(id, updateArticleDto);
  }

  @UseGuards(JWTGuards, UsersGuards, ContentDeleteGuards)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
