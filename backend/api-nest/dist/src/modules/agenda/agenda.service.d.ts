import { AgendaRepository } from './agenda.repository';
import { CreateAgendaDto } from './dto/create-agenda.dto';
import { UpdateAgendaDto } from './dto/update-agenda.dto';
export declare class AgendaService {
    private readonly repository;
    constructor(repository: AgendaRepository);
    create(dto: CreateAgendaDto): import("../../../generated/prisma/models").Prisma__AgendaClient<{
        id: string;
        created_at: Date;
        updated_at: Date;
        status: string;
        data: Date;
        evento: string;
        tipo: string;
        descricao: string;
        local: string;
        link: string;
        imagem: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
    findAll(): import("../../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        status: string;
        data: Date;
        evento: string;
        tipo: string;
        descricao: string;
        local: string;
        link: string;
        imagem: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        status: string;
        data: Date;
        evento: string;
        tipo: string;
        descricao: string;
        local: string;
        link: string;
        imagem: string | null;
    }>;
    update(id: string, dto: UpdateAgendaDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        status: string;
        data: Date;
        evento: string;
        tipo: string;
        descricao: string;
        local: string;
        link: string;
        imagem: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        status: string;
        data: Date;
        evento: string;
        tipo: string;
        descricao: string;
        local: string;
        link: string;
        imagem: string | null;
    }>;
}
