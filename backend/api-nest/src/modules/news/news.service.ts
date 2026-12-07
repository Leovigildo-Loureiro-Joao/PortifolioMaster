import { Injectable } from '@nestjs/common';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { NewsRepository } from './news.repository';

@Injectable()
export class NewsService {
  constructor(public repository: NewsRepository) {}

  create(createNewsDto: CreateNewsDto) {
    return this.repository.create(createNewsDto);
  }

  findAll() {
    return this.repository.findAll();
  }

  findOne(id: string) {
    return this.repository.findOne(id);
  }

  update(id: string, updateNewsDto: UpdateNewsDto) {
    return this.repository.update(id, updateNewsDto);
  }

  remove(id: string) {
    return this.repository.remove(id);
  }
}
