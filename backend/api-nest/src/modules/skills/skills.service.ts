import { Injectable } from '@nestjs/common';
import { SkillsRepository } from './skills.repository';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';

@Injectable()
export class SkillsService {
  constructor(public repository: SkillsRepository) {}

  create(createSkillDto: CreateSkillDto) {
    return this.repository.create(createSkillDto);
  }

  findAll() {
    return this.repository.findAll();
  }

  findOne(id: string) {
    return this.repository.findOne(id);
  }

  update(id: string, updateSkillDto: UpdateSkillDto) {
    return this.repository.update(id, updateSkillDto);
  }

  remove(id: string) {
    return this.repository.remove(id);
  }
}
