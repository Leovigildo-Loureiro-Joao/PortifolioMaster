import { Injectable } from '@nestjs/common';
import { ArticlesRepository } from './articles.repository';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@Injectable()
export class ArticlesService {
  constructor(public repository: ArticlesRepository) {}

  create(createArticleDto: CreateArticleDto) {
    return this.repository.create(createArticleDto);
  }

  findAll() {
    return this.repository.findAll();
  }

  findOne(id: string) {
    return this.repository.findOne(id);
  }

  update(id: string, updateArticleDto: UpdateArticleDto) {
    return this.repository.update(id, updateArticleDto);
  }

  remove(id: string) {
    return this.repository.remove(id);
  }
}
