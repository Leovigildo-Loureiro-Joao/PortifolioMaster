import { SkillsRepository } from './skills.repository';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';
export declare class SkillsService {
    repository: SkillsRepository;
    constructor(repository: SkillsRepository);
    create(createSkillDto: CreateSkillDto): Promise<{
        id: string;
        name: string;
        created_at: Date;
        updated_at: Date;
        percentage: number | null;
    }>;
    findAll(): Promise<{
        id: string;
        name: string;
        created_at: Date;
        updated_at: Date;
        percentage: number | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        name: string;
        created_at: Date;
        updated_at: Date;
        percentage: number | null;
    }>;
    update(id: string, updateSkillDto: UpdateSkillDto): Promise<{
        id: string;
        name: string;
        created_at: Date;
        updated_at: Date;
        percentage: number | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        created_at: Date;
        updated_at: Date;
        percentage: number | null;
    }>;
}
