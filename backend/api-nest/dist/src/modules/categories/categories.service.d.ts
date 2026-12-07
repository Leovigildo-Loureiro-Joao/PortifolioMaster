import { CategoriesRepository } from './categories.repository';
import { CreateCategoryDto } from '../categories/dto/create-category.dto';
import { UpdateCategoryDto } from '../categories/dto/update-category.dto';
export declare class CategoriesService {
    repository: CategoriesRepository;
    constructor(repository: CategoriesRepository);
    create(createCategoryDto: CreateCategoryDto): Promise<{
        id: string;
        name: string;
        slug: string;
        created_at: Date;
        updated_at: Date;
    }>;
    findAll(): Promise<({
        articles: {
            id: string;
            slug: string;
            created_at: Date;
            updated_at: Date;
            title: string;
            excerpt: string | null;
            content: string;
            capa_url: string | null;
            published_at: Date | null;
            category_id: string | null;
        }[];
    } & {
        id: string;
        name: string;
        slug: string;
        created_at: Date;
        updated_at: Date;
    })[]>;
    findOne(id: string): Promise<{
        articles: {
            id: string;
            slug: string;
            created_at: Date;
            updated_at: Date;
            title: string;
            excerpt: string | null;
            content: string;
            capa_url: string | null;
            published_at: Date | null;
            category_id: string | null;
        }[];
    } & {
        id: string;
        name: string;
        slug: string;
        created_at: Date;
        updated_at: Date;
    }>;
    update(id: string, updateCategoryDto: UpdateCategoryDto): Promise<{
        id: string;
        name: string;
        slug: string;
        created_at: Date;
        updated_at: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        slug: string;
        created_at: Date;
        updated_at: Date;
    }>;
}
