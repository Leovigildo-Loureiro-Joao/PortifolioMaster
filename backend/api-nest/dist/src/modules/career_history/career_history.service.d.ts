import { CareerHistoryRepository } from './career_history.repository';
import { CreateCareerHistoryDto } from './dto/create-career-history.dto';
import { UpdateCareerHistoryDto } from './dto/update-career-history.dto';
export declare class CareerHistoryService {
    repository: CareerHistoryRepository;
    constructor(repository: CareerHistoryRepository);
    create(createCareerHistoryDto: CreateCareerHistoryDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        description: string | null;
        role: string;
        company: string | null;
        period: string | null;
    }>;
    findAll(): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        description: string | null;
        role: string;
        company: string | null;
        period: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        description: string | null;
        role: string;
        company: string | null;
        period: string | null;
    }>;
    update(id: string, updateCareerHistoryDto: UpdateCareerHistoryDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        description: string | null;
        role: string;
        company: string | null;
        period: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        description: string | null;
        role: string;
        company: string | null;
        period: string | null;
    }>;
}
