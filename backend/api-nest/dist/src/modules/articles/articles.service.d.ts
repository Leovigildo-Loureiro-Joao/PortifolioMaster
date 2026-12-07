import { ArticlesRepository } from './articles.repository';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
export declare class ArticlesService {
    repository: ArticlesRepository;
    constructor(repository: ArticlesRepository);
    create(createArticleDto: CreateArticleDto): Promise<{
        category: {
            id: string;
            name: string;
            slug: string;
            created_at: Date;
            updated_at: Date;
        } | null;
    } & {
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
    }>;
    findAll(): Promise<({
        category: {
            id: string;
            name: string;
            slug: string;
            created_at: Date;
            updated_at: Date;
        } | null;
    } & {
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
    })[]>;
    findOne(id: string): Promise<{
        category: {
            id: string;
            name: string;
            slug: string;
            created_at: Date;
            updated_at: Date;
        } | null;
    } & {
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
    }>;
    update(id: string, updateArticleDto: UpdateArticleDto): Promise<{
        category: {
            id: string;
            name: string;
            slug: string;
            created_at: Date;
            updated_at: Date;
        } | null;
    } & {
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
    }>;
    remove(id: string): Promise<{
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
    }>;
}
