import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { NewsRepository } from './news.repository';
export declare class NewsService {
    repository: NewsRepository;
    constructor(repository: NewsRepository);
    create(createNewsDto: CreateNewsDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string;
        published_at: Date | null;
        description: string | null;
        capa: string | null;
        thumbnail_url: string | null;
        external_link: string | null;
        source_name: string | null;
        category: string | null;
    }>;
    findAll(): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string;
        published_at: Date | null;
        description: string | null;
        capa: string | null;
        thumbnail_url: string | null;
        external_link: string | null;
        source_name: string | null;
        category: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string;
        published_at: Date | null;
        description: string | null;
        capa: string | null;
        thumbnail_url: string | null;
        external_link: string | null;
        source_name: string | null;
        category: string | null;
    }>;
    update(id: string, updateNewsDto: UpdateNewsDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string;
        published_at: Date | null;
        description: string | null;
        capa: string | null;
        thumbnail_url: string | null;
        external_link: string | null;
        source_name: string | null;
        category: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string;
        published_at: Date | null;
        description: string | null;
        capa: string | null;
        thumbnail_url: string | null;
        external_link: string | null;
        source_name: string | null;
        category: string | null;
    }>;
}
