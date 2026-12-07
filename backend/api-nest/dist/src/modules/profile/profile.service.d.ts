import { ChangeProfileDto } from './dto/change-profile.dto';
import { ProfilesRepository } from './profile.repository';
export declare class ProfilesService {
    repository: ProfilesRepository;
    constructor(repository: ProfilesRepository);
    create(createProfileDto: ChangeProfileDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string | null;
        tagline: string | null;
        quote: string | null;
        bio: string | null;
        bio_description: string | null;
        location: string | null;
        experience_years: number | null;
        photo_url: string | null;
    }>;
    findAll(): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string | null;
        tagline: string | null;
        quote: string | null;
        bio: string | null;
        bio_description: string | null;
        location: string | null;
        experience_years: number | null;
        photo_url: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string | null;
        tagline: string | null;
        quote: string | null;
        bio: string | null;
        bio_description: string | null;
        location: string | null;
        experience_years: number | null;
        photo_url: string | null;
    } | null>;
    update(id: string, updateProfileDto: ChangeProfileDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string | null;
        tagline: string | null;
        quote: string | null;
        bio: string | null;
        bio_description: string | null;
        location: string | null;
        experience_years: number | null;
        photo_url: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        title: string | null;
        tagline: string | null;
        quote: string | null;
        bio: string | null;
        bio_description: string | null;
        location: string | null;
        experience_years: number | null;
        photo_url: string | null;
    }>;
}
