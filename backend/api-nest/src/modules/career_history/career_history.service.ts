import { Injectable } from '@nestjs/common';
import { CareerHistoryRepository } from './career_history.repository';
import { CreateCareerHistoryDto } from './dto/create-career-history.dto';
import { UpdateCareerHistoryDto } from './dto/update-career-history.dto';

@Injectable()
export class CareerHistoryService {
  constructor(public repository: CareerHistoryRepository) {}

  create(createCareerHistoryDto: CreateCareerHistoryDto) {
    return this.repository.create(createCareerHistoryDto);
  }

  findAll() {
    return this.repository.findAll();
  }

  findOne(id: string) {
    return this.repository.findOne(id);
  }

  update(id: string, updateCareerHistoryDto: UpdateCareerHistoryDto) {
    return this.repository.update(id, updateCareerHistoryDto);
  }

  remove(id: string) {
    return this.repository.remove(id);
  }
}
