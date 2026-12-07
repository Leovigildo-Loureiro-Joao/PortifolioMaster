import { Injectable } from '@nestjs/common';
import { ChangeProfileDto } from './dto/change-profile.dto';
import { ProfilesRepository } from './profile.repository';


@Injectable()
export class ProfilesService {

  constructor(public repository: ProfilesRepository) {}

  create(createProfileDto: ChangeProfileDto) {
    return this.repository.create(createProfileDto);
  }

  findAll() {
    return this.repository.findAll();
  }

  findOne(id: string) {
    return this.repository.findOne(id);
  }

  update(id: string, updateProfileDto: ChangeProfileDto) {
    return this.repository.update(id,updateProfileDto);
  }

  remove(id: string) {
    return this.repository.remove(id);
  }
}
