import { EpisodesRepository } from './episodes.repository';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';
export declare class EpisodesService {
    repository: EpisodesRepository;
    constructor(repository: EpisodesRepository);
    create(createEpisodeDto: CreateEpisodeDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string;
        published_at: Date | null;
        description: string | null;
        duration: number | null;
        capa: string | null;
        thumbnail_url: string | null;
        external_link: string | null;
    }>;
    findAll(): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string;
        published_at: Date | null;
        description: string | null;
        duration: number | null;
        capa: string | null;
        thumbnail_url: string | null;
        external_link: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string;
        published_at: Date | null;
        description: string | null;
        duration: number | null;
        capa: string | null;
        thumbnail_url: string | null;
        external_link: string | null;
    }>;
    update(id: string, updateEpisodeDto: UpdateEpisodeDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string;
        published_at: Date | null;
        description: string | null;
        duration: number | null;
        capa: string | null;
        thumbnail_url: string | null;
        external_link: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string;
        published_at: Date | null;
        description: string | null;
        duration: number | null;
        capa: string | null;
        thumbnail_url: string | null;
        external_link: string | null;
    }>;
}
