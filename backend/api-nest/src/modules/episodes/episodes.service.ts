import { Injectable } from '@nestjs/common';
import { EpisodesRepository } from './episodes.repository';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';

@Injectable()
export class EpisodesService {
  constructor(public repository: EpisodesRepository) {}

  create(createEpisodeDto: CreateEpisodeDto) {
    return this.repository.create(createEpisodeDto);
  }

  findAll() {
    return this.repository.findAll();
  }

  findOne(id: string) {
    return this.repository.findOne(id);
  }

  update(id: string, updateEpisodeDto: UpdateEpisodeDto) {
    return this.repository.update(id, updateEpisodeDto);
  }

  remove(id: string) {
    return this.repository.remove(id);
  }
}
