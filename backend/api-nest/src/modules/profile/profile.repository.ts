import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ChangeProfileDto } from './dto/change-profile.dto';

@Injectable()
export class ProfilesRepository {
  constructor(public prisma: PrismaService) {}

  public async create(createProfileMediaDto: ChangeProfileDto) {
     try {
        const profile=await this.prisma.profile.create(
          {
            data:{
                ...createProfileMediaDto
            }
          }
        )
        return profile
    } catch (error) {
        throw new BadRequestException("Verify your id")
    }
   
  }

  public async findAll() {
    return this.prisma.profile.findMany({ orderBy: { created_at: 'asc' } });
  }

  public async findOne(id: string) {
    try {
        const profile=await this.prisma.profile.findFirst(
          {
            where:{
                id:id
            }
          }
        )
        return profile
    } catch (error) {
        throw new BadRequestException("Verify your id")
    }
  }

  public async update(id: string, updateProfileMediaDto: ChangeProfileDto) {
     try {
        const profile=await this.prisma.profile.update(
          {
            where:{
                id:id
            },
            data:{
                ...updateProfileMediaDto
            }
          }
        )
        return profile
    } catch (error) {
        throw new BadRequestException("Verify your id")
    }
  }

  public async remove(id: string) {
    return await this.prisma.profile.delete({
        where:{
            id
        }
    });
  }
}
