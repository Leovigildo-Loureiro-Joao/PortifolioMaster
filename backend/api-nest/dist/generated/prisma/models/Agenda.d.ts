import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AgendaModel = runtime.Types.Result.DefaultSelection<Prisma.$AgendaPayload>;
export type AggregateAgenda = {
    _count: AgendaCountAggregateOutputType | null;
    _min: AgendaMinAggregateOutputType | null;
    _max: AgendaMaxAggregateOutputType | null;
};
export type AgendaMinAggregateOutputType = {
    id: string | null;
    data: Date | null;
    evento: string | null;
    tipo: string | null;
    descricao: string | null;
    local: string | null;
    status: string | null;
    link: string | null;
    imagem: string | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type AgendaMaxAggregateOutputType = {
    id: string | null;
    data: Date | null;
    evento: string | null;
    tipo: string | null;
    descricao: string | null;
    local: string | null;
    status: string | null;
    link: string | null;
    imagem: string | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type AgendaCountAggregateOutputType = {
    id: number;
    data: number;
    evento: number;
    tipo: number;
    descricao: number;
    local: number;
    status: number;
    link: number;
    imagem: number;
    created_at: number;
    updated_at: number;
    _all: number;
};
export type AgendaMinAggregateInputType = {
    id?: true;
    data?: true;
    evento?: true;
    tipo?: true;
    descricao?: true;
    local?: true;
    status?: true;
    link?: true;
    imagem?: true;
    created_at?: true;
    updated_at?: true;
};
export type AgendaMaxAggregateInputType = {
    id?: true;
    data?: true;
    evento?: true;
    tipo?: true;
    descricao?: true;
    local?: true;
    status?: true;
    link?: true;
    imagem?: true;
    created_at?: true;
    updated_at?: true;
};
export type AgendaCountAggregateInputType = {
    id?: true;
    data?: true;
    evento?: true;
    tipo?: true;
    descricao?: true;
    local?: true;
    status?: true;
    link?: true;
    imagem?: true;
    created_at?: true;
    updated_at?: true;
    _all?: true;
};
export type AgendaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AgendaWhereInput;
    orderBy?: Prisma.AgendaOrderByWithRelationInput | Prisma.AgendaOrderByWithRelationInput[];
    cursor?: Prisma.AgendaWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AgendaCountAggregateInputType;
    _min?: AgendaMinAggregateInputType;
    _max?: AgendaMaxAggregateInputType;
};
export type GetAgendaAggregateType<T extends AgendaAggregateArgs> = {
    [P in keyof T & keyof AggregateAgenda]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAgenda[P]> : Prisma.GetScalarType<T[P], AggregateAgenda[P]>;
};
export type AgendaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AgendaWhereInput;
    orderBy?: Prisma.AgendaOrderByWithAggregationInput | Prisma.AgendaOrderByWithAggregationInput[];
    by: Prisma.AgendaScalarFieldEnum[] | Prisma.AgendaScalarFieldEnum;
    having?: Prisma.AgendaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AgendaCountAggregateInputType | true;
    _min?: AgendaMinAggregateInputType;
    _max?: AgendaMaxAggregateInputType;
};
export type AgendaGroupByOutputType = {
    id: string;
    data: Date;
    evento: string;
    tipo: string;
    descricao: string;
    local: string;
    status: string;
    link: string;
    imagem: string | null;
    created_at: Date;
    updated_at: Date;
    _count: AgendaCountAggregateOutputType | null;
    _min: AgendaMinAggregateOutputType | null;
    _max: AgendaMaxAggregateOutputType | null;
};
export type GetAgendaGroupByPayload<T extends AgendaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AgendaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AgendaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AgendaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AgendaGroupByOutputType[P]>;
}>>;
export type AgendaWhereInput = {
    AND?: Prisma.AgendaWhereInput | Prisma.AgendaWhereInput[];
    OR?: Prisma.AgendaWhereInput[];
    NOT?: Prisma.AgendaWhereInput | Prisma.AgendaWhereInput[];
    id?: Prisma.StringFilter<"Agenda"> | string;
    data?: Prisma.DateTimeFilter<"Agenda"> | Date | string;
    evento?: Prisma.StringFilter<"Agenda"> | string;
    tipo?: Prisma.StringFilter<"Agenda"> | string;
    descricao?: Prisma.StringFilter<"Agenda"> | string;
    local?: Prisma.StringFilter<"Agenda"> | string;
    status?: Prisma.StringFilter<"Agenda"> | string;
    link?: Prisma.StringFilter<"Agenda"> | string;
    imagem?: Prisma.StringNullableFilter<"Agenda"> | string | null;
    created_at?: Prisma.DateTimeFilter<"Agenda"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Agenda"> | Date | string;
};
export type AgendaOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    data?: Prisma.SortOrder;
    evento?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    descricao?: Prisma.SortOrder;
    local?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    link?: Prisma.SortOrder;
    imagem?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type AgendaWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AgendaWhereInput | Prisma.AgendaWhereInput[];
    OR?: Prisma.AgendaWhereInput[];
    NOT?: Prisma.AgendaWhereInput | Prisma.AgendaWhereInput[];
    data?: Prisma.DateTimeFilter<"Agenda"> | Date | string;
    evento?: Prisma.StringFilter<"Agenda"> | string;
    tipo?: Prisma.StringFilter<"Agenda"> | string;
    descricao?: Prisma.StringFilter<"Agenda"> | string;
    local?: Prisma.StringFilter<"Agenda"> | string;
    status?: Prisma.StringFilter<"Agenda"> | string;
    link?: Prisma.StringFilter<"Agenda"> | string;
    imagem?: Prisma.StringNullableFilter<"Agenda"> | string | null;
    created_at?: Prisma.DateTimeFilter<"Agenda"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Agenda"> | Date | string;
}, "id">;
export type AgendaOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    data?: Prisma.SortOrder;
    evento?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    descricao?: Prisma.SortOrder;
    local?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    link?: Prisma.SortOrder;
    imagem?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    _count?: Prisma.AgendaCountOrderByAggregateInput;
    _max?: Prisma.AgendaMaxOrderByAggregateInput;
    _min?: Prisma.AgendaMinOrderByAggregateInput;
};
export type AgendaScalarWhereWithAggregatesInput = {
    AND?: Prisma.AgendaScalarWhereWithAggregatesInput | Prisma.AgendaScalarWhereWithAggregatesInput[];
    OR?: Prisma.AgendaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AgendaScalarWhereWithAggregatesInput | Prisma.AgendaScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Agenda"> | string;
    data?: Prisma.DateTimeWithAggregatesFilter<"Agenda"> | Date | string;
    evento?: Prisma.StringWithAggregatesFilter<"Agenda"> | string;
    tipo?: Prisma.StringWithAggregatesFilter<"Agenda"> | string;
    descricao?: Prisma.StringWithAggregatesFilter<"Agenda"> | string;
    local?: Prisma.StringWithAggregatesFilter<"Agenda"> | string;
    status?: Prisma.StringWithAggregatesFilter<"Agenda"> | string;
    link?: Prisma.StringWithAggregatesFilter<"Agenda"> | string;
    imagem?: Prisma.StringNullableWithAggregatesFilter<"Agenda"> | string | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"Agenda"> | Date | string;
    updated_at?: Prisma.DateTimeWithAggregatesFilter<"Agenda"> | Date | string;
};
export type AgendaCreateInput = {
    id?: string;
    data: Date | string;
    evento: string;
    tipo: string;
    descricao: string;
    local: string;
    status: string;
    link: string;
    imagem?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type AgendaUncheckedCreateInput = {
    id?: string;
    data: Date | string;
    evento: string;
    tipo: string;
    descricao: string;
    local: string;
    status: string;
    link: string;
    imagem?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type AgendaUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    evento?: Prisma.StringFieldUpdateOperationsInput | string;
    tipo?: Prisma.StringFieldUpdateOperationsInput | string;
    descricao?: Prisma.StringFieldUpdateOperationsInput | string;
    local?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    link?: Prisma.StringFieldUpdateOperationsInput | string;
    imagem?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AgendaUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    evento?: Prisma.StringFieldUpdateOperationsInput | string;
    tipo?: Prisma.StringFieldUpdateOperationsInput | string;
    descricao?: Prisma.StringFieldUpdateOperationsInput | string;
    local?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    link?: Prisma.StringFieldUpdateOperationsInput | string;
    imagem?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AgendaCreateManyInput = {
    id?: string;
    data: Date | string;
    evento: string;
    tipo: string;
    descricao: string;
    local: string;
    status: string;
    link: string;
    imagem?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type AgendaUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    evento?: Prisma.StringFieldUpdateOperationsInput | string;
    tipo?: Prisma.StringFieldUpdateOperationsInput | string;
    descricao?: Prisma.StringFieldUpdateOperationsInput | string;
    local?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    link?: Prisma.StringFieldUpdateOperationsInput | string;
    imagem?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AgendaUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    evento?: Prisma.StringFieldUpdateOperationsInput | string;
    tipo?: Prisma.StringFieldUpdateOperationsInput | string;
    descricao?: Prisma.StringFieldUpdateOperationsInput | string;
    local?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    link?: Prisma.StringFieldUpdateOperationsInput | string;
    imagem?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AgendaCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    data?: Prisma.SortOrder;
    evento?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    descricao?: Prisma.SortOrder;
    local?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    link?: Prisma.SortOrder;
    imagem?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type AgendaMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    data?: Prisma.SortOrder;
    evento?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    descricao?: Prisma.SortOrder;
    local?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    link?: Prisma.SortOrder;
    imagem?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type AgendaMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    data?: Prisma.SortOrder;
    evento?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    descricao?: Prisma.SortOrder;
    local?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    link?: Prisma.SortOrder;
    imagem?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type AgendaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    data?: boolean;
    evento?: boolean;
    tipo?: boolean;
    descricao?: boolean;
    local?: boolean;
    status?: boolean;
    link?: boolean;
    imagem?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["agenda"]>;
export type AgendaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    data?: boolean;
    evento?: boolean;
    tipo?: boolean;
    descricao?: boolean;
    local?: boolean;
    status?: boolean;
    link?: boolean;
    imagem?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["agenda"]>;
export type AgendaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    data?: boolean;
    evento?: boolean;
    tipo?: boolean;
    descricao?: boolean;
    local?: boolean;
    status?: boolean;
    link?: boolean;
    imagem?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["agenda"]>;
export type AgendaSelectScalar = {
    id?: boolean;
    data?: boolean;
    evento?: boolean;
    tipo?: boolean;
    descricao?: boolean;
    local?: boolean;
    status?: boolean;
    link?: boolean;
    imagem?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
};
export type AgendaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "data" | "evento" | "tipo" | "descricao" | "local" | "status" | "link" | "imagem" | "created_at" | "updated_at", ExtArgs["result"]["agenda"]>;
export type $AgendaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Agenda";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        data: Date;
        evento: string;
        tipo: string;
        descricao: string;
        local: string;
        status: string;
        link: string;
        imagem: string | null;
        created_at: Date;
        updated_at: Date;
    }, ExtArgs["result"]["agenda"]>;
    composites: {};
};
export type AgendaGetPayload<S extends boolean | null | undefined | AgendaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AgendaPayload, S>;
export type AgendaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AgendaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AgendaCountAggregateInputType | true;
};
export interface AgendaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Agenda'];
        meta: {
            name: 'Agenda';
        };
    };
    findUnique<T extends AgendaFindUniqueArgs>(args: Prisma.SelectSubset<T, AgendaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AgendaClient<runtime.Types.Result.GetResult<Prisma.$AgendaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AgendaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AgendaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AgendaClient<runtime.Types.Result.GetResult<Prisma.$AgendaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AgendaFindFirstArgs>(args?: Prisma.SelectSubset<T, AgendaFindFirstArgs<ExtArgs>>): Prisma.Prisma__AgendaClient<runtime.Types.Result.GetResult<Prisma.$AgendaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AgendaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AgendaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AgendaClient<runtime.Types.Result.GetResult<Prisma.$AgendaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AgendaFindManyArgs>(args?: Prisma.SelectSubset<T, AgendaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AgendaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AgendaCreateArgs>(args: Prisma.SelectSubset<T, AgendaCreateArgs<ExtArgs>>): Prisma.Prisma__AgendaClient<runtime.Types.Result.GetResult<Prisma.$AgendaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AgendaCreateManyArgs>(args?: Prisma.SelectSubset<T, AgendaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AgendaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AgendaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AgendaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AgendaDeleteArgs>(args: Prisma.SelectSubset<T, AgendaDeleteArgs<ExtArgs>>): Prisma.Prisma__AgendaClient<runtime.Types.Result.GetResult<Prisma.$AgendaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AgendaUpdateArgs>(args: Prisma.SelectSubset<T, AgendaUpdateArgs<ExtArgs>>): Prisma.Prisma__AgendaClient<runtime.Types.Result.GetResult<Prisma.$AgendaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AgendaDeleteManyArgs>(args?: Prisma.SelectSubset<T, AgendaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AgendaUpdateManyArgs>(args: Prisma.SelectSubset<T, AgendaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AgendaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AgendaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AgendaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AgendaUpsertArgs>(args: Prisma.SelectSubset<T, AgendaUpsertArgs<ExtArgs>>): Prisma.Prisma__AgendaClient<runtime.Types.Result.GetResult<Prisma.$AgendaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AgendaCountArgs>(args?: Prisma.Subset<T, AgendaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AgendaCountAggregateOutputType> : number>;
    aggregate<T extends AgendaAggregateArgs>(args: Prisma.Subset<T, AgendaAggregateArgs>): Prisma.PrismaPromise<GetAgendaAggregateType<T>>;
    groupBy<T extends AgendaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AgendaGroupByArgs['orderBy'];
    } : {
        orderBy?: AgendaGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AgendaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAgendaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AgendaFieldRefs;
}
export interface Prisma__AgendaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AgendaFieldRefs {
    readonly id: Prisma.FieldRef<"Agenda", 'String'>;
    readonly data: Prisma.FieldRef<"Agenda", 'DateTime'>;
    readonly evento: Prisma.FieldRef<"Agenda", 'String'>;
    readonly tipo: Prisma.FieldRef<"Agenda", 'String'>;
    readonly descricao: Prisma.FieldRef<"Agenda", 'String'>;
    readonly local: Prisma.FieldRef<"Agenda", 'String'>;
    readonly status: Prisma.FieldRef<"Agenda", 'String'>;
    readonly link: Prisma.FieldRef<"Agenda", 'String'>;
    readonly imagem: Prisma.FieldRef<"Agenda", 'String'>;
    readonly created_at: Prisma.FieldRef<"Agenda", 'DateTime'>;
    readonly updated_at: Prisma.FieldRef<"Agenda", 'DateTime'>;
}
export type AgendaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AgendaSelect<ExtArgs> | null;
    omit?: Prisma.AgendaOmit<ExtArgs> | null;
    where: Prisma.AgendaWhereUniqueInput;
};
export type AgendaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AgendaSelect<ExtArgs> | null;
    omit?: Prisma.AgendaOmit<ExtArgs> | null;
    where: Prisma.AgendaWhereUniqueInput;
};
export type AgendaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AgendaSelect<ExtArgs> | null;
    omit?: Prisma.AgendaOmit<ExtArgs> | null;
    where?: Prisma.AgendaWhereInput;
    orderBy?: Prisma.AgendaOrderByWithRelationInput | Prisma.AgendaOrderByWithRelationInput[];
    cursor?: Prisma.AgendaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AgendaScalarFieldEnum | Prisma.AgendaScalarFieldEnum[];
};
export type AgendaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AgendaSelect<ExtArgs> | null;
    omit?: Prisma.AgendaOmit<ExtArgs> | null;
    where?: Prisma.AgendaWhereInput;
    orderBy?: Prisma.AgendaOrderByWithRelationInput | Prisma.AgendaOrderByWithRelationInput[];
    cursor?: Prisma.AgendaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AgendaScalarFieldEnum | Prisma.AgendaScalarFieldEnum[];
};
export type AgendaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AgendaSelect<ExtArgs> | null;
    omit?: Prisma.AgendaOmit<ExtArgs> | null;
    where?: Prisma.AgendaWhereInput;
    orderBy?: Prisma.AgendaOrderByWithRelationInput | Prisma.AgendaOrderByWithRelationInput[];
    cursor?: Prisma.AgendaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AgendaScalarFieldEnum | Prisma.AgendaScalarFieldEnum[];
};
export type AgendaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AgendaSelect<ExtArgs> | null;
    omit?: Prisma.AgendaOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AgendaCreateInput, Prisma.AgendaUncheckedCreateInput>;
};
export type AgendaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AgendaCreateManyInput | Prisma.AgendaCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AgendaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AgendaSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AgendaOmit<ExtArgs> | null;
    data: Prisma.AgendaCreateManyInput | Prisma.AgendaCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AgendaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AgendaSelect<ExtArgs> | null;
    omit?: Prisma.AgendaOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AgendaUpdateInput, Prisma.AgendaUncheckedUpdateInput>;
    where: Prisma.AgendaWhereUniqueInput;
};
export type AgendaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AgendaUpdateManyMutationInput, Prisma.AgendaUncheckedUpdateManyInput>;
    where?: Prisma.AgendaWhereInput;
    limit?: number;
};
export type AgendaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AgendaSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AgendaOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AgendaUpdateManyMutationInput, Prisma.AgendaUncheckedUpdateManyInput>;
    where?: Prisma.AgendaWhereInput;
    limit?: number;
};
export type AgendaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AgendaSelect<ExtArgs> | null;
    omit?: Prisma.AgendaOmit<ExtArgs> | null;
    where: Prisma.AgendaWhereUniqueInput;
    create: Prisma.XOR<Prisma.AgendaCreateInput, Prisma.AgendaUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AgendaUpdateInput, Prisma.AgendaUncheckedUpdateInput>;
};
export type AgendaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AgendaSelect<ExtArgs> | null;
    omit?: Prisma.AgendaOmit<ExtArgs> | null;
    where: Prisma.AgendaWhereUniqueInput;
};
export type AgendaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AgendaWhereInput;
    limit?: number;
};
export type AgendaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AgendaSelect<ExtArgs> | null;
    omit?: Prisma.AgendaOmit<ExtArgs> | null;
};
