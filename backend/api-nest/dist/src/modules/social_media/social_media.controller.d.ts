import { SocialMediasService } from './social_media.service';
import { ChangeSocialMediaDto } from './dto/change-social_media.dto';
export declare class SocialMediasController {
    private readonly sService;
    constructor(sService: SocialMediasService);
    create(createSocialMediaDto: ChangeSocialMediaDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        platform: string;
        profile_url: string;
        icon_name: string | null;
    }>;
    findAll(): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        platform: string;
        profile_url: string;
        icon_name: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        platform: string;
        profile_url: string;
        icon_name: string | null;
    } | null>;
    update(id: string, updateSocialMediaDto: ChangeSocialMediaDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        platform: string;
        profile_url: string;
        icon_name: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        platform: string;
        profile_url: string;
        icon_name: string | null;
    }>;
}
