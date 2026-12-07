import { BadRequestException, Injectable } from '@nestjs/common';
import { SocialMediasRepository } from './social_media.repository';
import { ChangeSocialMediaDto } from './dto/change-social_media.dto';

@Injectable()
export class SocialMediasService {

   constructor(public repository: SocialMediasRepository) {}

  create(createSocialMediaDto: ChangeSocialMediaDto) {
    try {
        return this.repository.create(createSocialMediaDto);    
    } catch (error) {
        throw new BadRequestException("Verify your body")
    }
  }

  findAll() {
    return  this.repository.findAll();
  }

  findOne(id: string) {
    return  this.repository.findOne(id);
  }

  update(id: string, updateSocialMediaDto: ChangeSocialMediaDto) {
    return this.repository.update(id,updateSocialMediaDto);
  }

  remove(id: string) {
    return  this.repository.remove(id);
  }
}
