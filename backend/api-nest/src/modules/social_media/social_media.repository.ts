import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { ChangeSocialMediaDto } from './dto/change-social_media.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SocialMediasRepository {
  constructor(public prisma: PrismaService) {}

  public async create(createSocialMediaDto: ChangeSocialMediaDto) {
    try {
        const social=await this.prisma.socialLink.create(
            {
                data:{
                    platform: createSocialMediaDto.platform,
                    profile_url: createSocialMediaDto.profile_url,
                    icon_name: createSocialMediaDto.icon_name,
                    created_at: new Date(),
                    updated_at: new Date()
                }
            }
        )

        return social
    } catch (error) {
        throw new BadRequestException("Verify your body")
    }
   
  }

  public async findAll() {
    const social=await this.prisma.socialLink.findMany()
    return social;
  }

  public async findOne(id: string) {
    try {
        const social=await this.prisma.socialLink.findFirst(
          {
            where:{
                id:id
            }
          }
        )
        return social
    } catch (error) {
        throw new BadRequestException("Verify your id")
    }
  }

  public async update(id: string, updateSocialMediaDto: ChangeSocialMediaDto) {
    try {
        const social=await this.prisma.socialLink.update(
            {
                where:{
                    id:id
                },
                data:{
                    platform: updateSocialMediaDto.platform,
                    profile_url: updateSocialMediaDto.profile_url,
                    icon_name: updateSocialMediaDto.icon_name
                }
            }
        )

        return social
    } catch (error) {
        throw new BadRequestException("Verify your body or Id in URL")
    }
  }

  public async remove(id: string) {
    return await this.prisma.socialLink.delete({
        where:{
            id
        }
    });
  }
}
