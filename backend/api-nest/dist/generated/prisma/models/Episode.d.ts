import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EpisodeModel = runtime.Types.Result.DefaultSelection<Prisma.$EpisodePayload>;
export type AggregateEpisode = {
    _count: EpisodeCountAggregateOutputType | null;
    _avg: EpisodeAvgAggregateOutputType | null;
    _sum: EpisodeSumAggregateOutputType | null;
    _min: EpisodeMinAggregateOutputType | null;
    _max: EpisodeMaxAggregateOutputType | null;
};
export type EpisodeAvgAggregateOutputType = {
    duration: number | null;
};
export type EpisodeSumAggregateOutputType = {
    duration: number | null;
};
export type EpisodeMinAggregateOutputType = {
    id: string | null;
    title: string | null;
    description: string | null;
    duration: number | null;
    published_at: Date | null;
    capa: string | null;
    thumbnail_url: string | null;
    external_link: string | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type EpisodeMaxAggregateOutputType = {
    id: string | null;
    title: string | null;
    description: string | null;
    duration: number | null;
    published_at: Date | null;
    capa: string | null;
    thumbnail_url: string | null;
    external_link: string | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type EpisodeCountAggregateOutputType = {
    id: number;
    title: number;
    description: number;
    duration: number;
    published_at: number;
    capa: number;
    thumbnail_url: number;
    external_link: number;
    created_at: number;
    updated_at: number;
    _all: number;
};
export type EpisodeAvgAggregateInputType = {
    duration?: true;
};
export type EpisodeSumAggregateInputType = {
    duration?: true;
};
export type EpisodeMinAggregateInputType = {
    id?: true;
    title?: true;
    description?: true;
    duration?: true;
    published_at?: true;
    capa?: true;
    thumbnail_url?: true;
    external_link?: true;
    created_at?: true;
    updated_at?: true;
};
export type EpisodeMaxAggregateInputType = {
    id?: true;
    title?: true;
    description?: true;
    duration?: true;
    published_at?: true;
    capa?: true;
    thumbnail_url?: true;
    external_link?: true;
    created_at?: true;
    updated_at?: true;
};
export type EpisodeCountAggregateInputType = {
    id?: true;
    title?: true;
    description?: true;
    duration?: true;
    published_at?: true;
    capa?: true;
    thumbnail_url?: true;
    external_link?: true;
    created_at?: true;
    updated_at?: true;
    _all?: true;
};
export type EpisodeAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EpisodeWhereInput;
    orderBy?: Prisma.EpisodeOrderByWithRelationInput | Prisma.EpisodeOrderByWithRelationInput[];
    cursor?: Prisma.EpisodeWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EpisodeCountAggregateInputType;
    _avg?: EpisodeAvgAggregateInputType;
    _sum?: EpisodeSumAggregateInputType;
    _min?: EpisodeMinAggregateInputType;
    _max?: EpisodeMaxAggregateInputType;
};
export type GetEpisodeAggregateType<T extends EpisodeAggregateArgs> = {
    [P in keyof T & keyof AggregateEpisode]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEpisode[P]> : Prisma.GetScalarType<T[P], AggregateEpisode[P]>;
};
export type EpisodeGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EpisodeWhereInput;
    orderBy?: Prisma.EpisodeOrderByWithAggregationInput | Prisma.EpisodeOrderByWithAggregationInput[];
    by: Prisma.EpisodeScalarFieldEnum[] | Prisma.EpisodeScalarFieldEnum;
    having?: Prisma.EpisodeScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EpisodeCountAggregateInputType | true;
    _avg?: EpisodeAvgAggregateInputType;
    _sum?: EpisodeSumAggregateInputType;
    _min?: EpisodeMinAggregateInputType;
    _max?: EpisodeMaxAggregateInputType;
};
export type EpisodeGroupByOutputType = {
    id: string;
    title: string;
    description: string | null;
    duration: number | null;
    published_at: Date | null;
    capa: string | null;
    thumbnail_url: string | null;
    external_link: string | null;
    created_at: Date;
    updated_at: Date;
    _count: EpisodeCountAggregateOutputType | null;
    _avg: EpisodeAvgAggregateOutputType | null;
    _sum: EpisodeSumAggregateOutputType | null;
    _min: EpisodeMinAggregateOutputType | null;
    _max: EpisodeMaxAggregateOutputType | null;
};
export type GetEpisodeGroupByPayload<T extends EpisodeGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EpisodeGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EpisodeGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EpisodeGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EpisodeGroupByOutputType[P]>;
}>>;
export type EpisodeWhereInput = {
    AND?: Prisma.EpisodeWhereInput | Prisma.EpisodeWhereInput[];
    OR?: Prisma.EpisodeWhereInput[];
    NOT?: Prisma.EpisodeWhereInput | Prisma.EpisodeWhereInput[];
    id?: Prisma.StringFilter<"Episode"> | string;
    title?: Prisma.StringFilter<"Episode"> | string;
    description?: Prisma.StringNullableFilter<"Episode"> | string | null;
    duration?: Prisma.IntNullableFilter<"Episode"> | number | null;
    published_at?: Prisma.DateTimeNullableFilter<"Episode"> | Date | string | null;
    capa?: Prisma.StringNullableFilter<"Episode"> | string | null;
    thumbnail_url?: Prisma.StringNullableFilter<"Episode"> | string | null;
    external_link?: Prisma.StringNullableFilter<"Episode"> | string | null;
    created_at?: Prisma.DateTimeFilter<"Episode"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Episode"> | Date | string;
};
export type EpisodeOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    duration?: Prisma.SortOrderInput | Prisma.SortOrder;
    published_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    capa?: Prisma.SortOrderInput | Prisma.SortOrder;
    thumbnail_url?: Prisma.SortOrderInput | Prisma.SortOrder;
    external_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type EpisodeWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.EpisodeWhereInput | Prisma.EpisodeWhereInput[];
    OR?: Prisma.EpisodeWhereInput[];
    NOT?: Prisma.EpisodeWhereInput | Prisma.EpisodeWhereInput[];
    title?: Prisma.StringFilter<"Episode"> | string;
    description?: Prisma.StringNullableFilter<"Episode"> | string | null;
    duration?: Prisma.IntNullableFilter<"Episode"> | number | null;
    published_at?: Prisma.DateTimeNullableFilter<"Episode"> | Date | string | null;
    capa?: Prisma.StringNullableFilter<"Episode"> | string | null;
    thumbnail_url?: Prisma.StringNullableFilter<"Episode"> | string | null;
    external_link?: Prisma.StringNullableFilter<"Episode"> | string | null;
    created_at?: Prisma.DateTimeFilter<"Episode"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Episode"> | Date | string;
}, "id">;
export type EpisodeOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    duration?: Prisma.SortOrderInput | Prisma.SortOrder;
    published_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    capa?: Prisma.SortOrderInput | Prisma.SortOrder;
    thumbnail_url?: Prisma.SortOrderInput | Prisma.SortOrder;
    external_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    _count?: Prisma.EpisodeCountOrderByAggregateInput;
    _avg?: Prisma.EpisodeAvgOrderByAggregateInput;
    _max?: Prisma.EpisodeMaxOrderByAggregateInput;
    _min?: Prisma.EpisodeMinOrderByAggregateInput;
    _sum?: Prisma.EpisodeSumOrderByAggregateInput;
};
export type EpisodeScalarWhereWithAggregatesInput = {
    AND?: Prisma.EpisodeScalarWhereWithAggregatesInput | Prisma.EpisodeScalarWhereWithAggregatesInput[];
    OR?: Prisma.EpisodeScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EpisodeScalarWhereWithAggregatesInput | Prisma.EpisodeScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Episode"> | string;
    title?: Prisma.StringWithAggregatesFilter<"Episode"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Episode"> | string | null;
    duration?: Prisma.IntNullableWithAggregatesFilter<"Episode"> | number | null;
    published_at?: Prisma.DateTimeNullableWithAggregatesFilter<"Episode"> | Date | string | null;
    capa?: Prisma.StringNullableWithAggregatesFilter<"Episode"> | string | null;
    thumbnail_url?: Prisma.StringNullableWithAggregatesFilter<"Episode"> | string | null;
    external_link?: Prisma.StringNullableWithAggregatesFilter<"Episode"> | string | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"Episode"> | Date | string;
    updated_at?: Prisma.DateTimeWithAggregatesFilter<"Episode"> | Date | string;
};
export type EpisodeCreateInput = {
    id?: string;
    title: string;
    description?: string | null;
    duration?: number | null;
    published_at?: Date | string | null;
    capa?: string | null;
    thumbnail_url?: string | null;
    external_link?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type EpisodeUncheckedCreateInput = {
    id?: string;
    title: string;
    description?: string | null;
    duration?: number | null;
    published_at?: Date | string | null;
    capa?: string | null;
    thumbnail_url?: string | null;
    external_link?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type EpisodeUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    duration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    capa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    thumbnail_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    external_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EpisodeUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    duration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    capa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    thumbnail_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    external_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EpisodeCreateManyInput = {
    id?: string;
    title: string;
    description?: string | null;
    duration?: number | null;
    published_at?: Date | string | null;
    capa?: string | null;
    thumbnail_url?: string | null;
    external_link?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type EpisodeUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    duration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    capa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    thumbnail_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    external_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EpisodeUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    duration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    capa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    thumbnail_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    external_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EpisodeCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    duration?: Prisma.SortOrder;
    published_at?: Prisma.SortOrder;
    capa?: Prisma.SortOrder;
    thumbnail_url?: Prisma.SortOrder;
    external_link?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type EpisodeAvgOrderByAggregateInput = {
    duration?: Prisma.SortOrder;
};
export type EpisodeMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    duration?: Prisma.SortOrder;
    published_at?: Prisma.SortOrder;
    capa?: Prisma.SortOrder;
    thumbnail_url?: Prisma.SortOrder;
    external_link?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type EpisodeMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    duration?: Prisma.SortOrder;
    published_at?: Prisma.SortOrder;
    capa?: Prisma.SortOrder;
    thumbnail_url?: Prisma.SortOrder;
    external_link?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type EpisodeSumOrderByAggregateInput = {
    duration?: Prisma.SortOrder;
};
export type EpisodeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    description?: boolean;
    duration?: boolean;
    published_at?: boolean;
    capa?: boolean;
    thumbnail_url?: boolean;
    external_link?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["episode"]>;
export type EpisodeSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    description?: boolean;
    duration?: boolean;
    published_at?: boolean;
    capa?: boolean;
    thumbnail_url?: boolean;
    external_link?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["episode"]>;
export type EpisodeSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    description?: boolean;
    duration?: boolean;
    published_at?: boolean;
    capa?: boolean;
    thumbnail_url?: boolean;
    external_link?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["episode"]>;
export type EpisodeSelectScalar = {
    id?: boolean;
    title?: boolean;
    description?: boolean;
    duration?: boolean;
    published_at?: boolean;
    capa?: boolean;
    thumbnail_url?: boolean;
    external_link?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
};
export type EpisodeOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "title" | "description" | "duration" | "published_at" | "capa" | "thumbnail_url" | "external_link" | "created_at" | "updated_at", ExtArgs["result"]["episode"]>;
export type $EpisodePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Episode";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        title: string;
        description: string | null;
        duration: number | null;
        published_at: Date | null;
        capa: string | null;
        thumbnail_url: string | null;
        external_link: string | null;
        created_at: Date;
        updated_at: Date;
    }, ExtArgs["result"]["episode"]>;
    composites: {};
};
export type EpisodeGetPayload<S extends boolean | null | undefined | EpisodeDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EpisodePayload, S>;
export type EpisodeCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EpisodeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EpisodeCountAggregateInputType | true;
};
export interface EpisodeDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Episode'];
        meta: {
            name: 'Episode';
        };
    };
    findUnique<T extends EpisodeFindUniqueArgs>(args: Prisma.SelectSubset<T, EpisodeFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EpisodeClient<runtime.Types.Result.GetResult<Prisma.$EpisodePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EpisodeFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EpisodeFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EpisodeClient<runtime.Types.Result.GetResult<Prisma.$EpisodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EpisodeFindFirstArgs>(args?: Prisma.SelectSubset<T, EpisodeFindFirstArgs<ExtArgs>>): Prisma.Prisma__EpisodeClient<runtime.Types.Result.GetResult<Prisma.$EpisodePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EpisodeFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EpisodeFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EpisodeClient<runtime.Types.Result.GetResult<Prisma.$EpisodePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EpisodeFindManyArgs>(args?: Prisma.SelectSubset<T, EpisodeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EpisodePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EpisodeCreateArgs>(args: Prisma.SelectSubset<T, EpisodeCreateArgs<ExtArgs>>): Prisma.Prisma__EpisodeClient<runtime.Types.Result.GetResult<Prisma.$EpisodePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EpisodeCreateManyArgs>(args?: Prisma.SelectSubset<T, EpisodeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends EpisodeCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, EpisodeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EpisodePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends EpisodeDeleteArgs>(args: Prisma.SelectSubset<T, EpisodeDeleteArgs<ExtArgs>>): Prisma.Prisma__EpisodeClient<runtime.Types.Result.GetResult<Prisma.$EpisodePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EpisodeUpdateArgs>(args: Prisma.SelectSubset<T, EpisodeUpdateArgs<ExtArgs>>): Prisma.Prisma__EpisodeClient<runtime.Types.Result.GetResult<Prisma.$EpisodePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EpisodeDeleteManyArgs>(args?: Prisma.SelectSubset<T, EpisodeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EpisodeUpdateManyArgs>(args: Prisma.SelectSubset<T, EpisodeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends EpisodeUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, EpisodeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EpisodePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends EpisodeUpsertArgs>(args: Prisma.SelectSubset<T, EpisodeUpsertArgs<ExtArgs>>): Prisma.Prisma__EpisodeClient<runtime.Types.Result.GetResult<Prisma.$EpisodePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EpisodeCountArgs>(args?: Prisma.Subset<T, EpisodeCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EpisodeCountAggregateOutputType> : number>;
    aggregate<T extends EpisodeAggregateArgs>(args: Prisma.Subset<T, EpisodeAggregateArgs>): Prisma.PrismaPromise<GetEpisodeAggregateType<T>>;
    groupBy<T extends EpisodeGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EpisodeGroupByArgs['orderBy'];
    } : {
        orderBy?: EpisodeGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EpisodeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEpisodeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EpisodeFieldRefs;
}
export interface Prisma__EpisodeClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EpisodeFieldRefs {
    readonly id: Prisma.FieldRef<"Episode", 'String'>;
    readonly title: Prisma.FieldRef<"Episode", 'String'>;
    readonly description: Prisma.FieldRef<"Episode", 'String'>;
    readonly duration: Prisma.FieldRef<"Episode", 'Int'>;
    readonly published_at: Prisma.FieldRef<"Episode", 'DateTime'>;
    readonly capa: Prisma.FieldRef<"Episode", 'String'>;
    readonly thumbnail_url: Prisma.FieldRef<"Episode", 'String'>;
    readonly external_link: Prisma.FieldRef<"Episode", 'String'>;
    readonly created_at: Prisma.FieldRef<"Episode", 'DateTime'>;
    readonly updated_at: Prisma.FieldRef<"Episode", 'DateTime'>;
}
export type EpisodeFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EpisodeSelect<ExtArgs> | null;
    omit?: Prisma.EpisodeOmit<ExtArgs> | null;
    where: Prisma.EpisodeWhereUniqueInput;
};
export type EpisodeFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EpisodeSelect<ExtArgs> | null;
    omit?: Prisma.EpisodeOmit<ExtArgs> | null;
    where: Prisma.EpisodeWhereUniqueInput;
};
export type EpisodeFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EpisodeSelect<ExtArgs> | null;
    omit?: Prisma.EpisodeOmit<ExtArgs> | null;
    where?: Prisma.EpisodeWhereInput;
    orderBy?: Prisma.EpisodeOrderByWithRelationInput | Prisma.EpisodeOrderByWithRelationInput[];
    cursor?: Prisma.EpisodeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EpisodeScalarFieldEnum | Prisma.EpisodeScalarFieldEnum[];
};
export type EpisodeFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EpisodeSelect<ExtArgs> | null;
    omit?: Prisma.EpisodeOmit<ExtArgs> | null;
    where?: Prisma.EpisodeWhereInput;
    orderBy?: Prisma.EpisodeOrderByWithRelationInput | Prisma.EpisodeOrderByWithRelationInput[];
    cursor?: Prisma.EpisodeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EpisodeScalarFieldEnum | Prisma.EpisodeScalarFieldEnum[];
};
export type EpisodeFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EpisodeSelect<ExtArgs> | null;
    omit?: Prisma.EpisodeOmit<ExtArgs> | null;
    where?: Prisma.EpisodeWhereInput;
    orderBy?: Prisma.EpisodeOrderByWithRelationInput | Prisma.EpisodeOrderByWithRelationInput[];
    cursor?: Prisma.EpisodeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EpisodeScalarFieldEnum | Prisma.EpisodeScalarFieldEnum[];
};
export type EpisodeCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EpisodeSelect<ExtArgs> | null;
    omit?: Prisma.EpisodeOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EpisodeCreateInput, Prisma.EpisodeUncheckedCreateInput>;
};
export type EpisodeCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EpisodeCreateManyInput | Prisma.EpisodeCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EpisodeCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EpisodeSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EpisodeOmit<ExtArgs> | null;
    data: Prisma.EpisodeCreateManyInput | Prisma.EpisodeCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EpisodeUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EpisodeSelect<ExtArgs> | null;
    omit?: Prisma.EpisodeOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EpisodeUpdateInput, Prisma.EpisodeUncheckedUpdateInput>;
    where: Prisma.EpisodeWhereUniqueInput;
};
export type EpisodeUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EpisodeUpdateManyMutationInput, Prisma.EpisodeUncheckedUpdateManyInput>;
    where?: Prisma.EpisodeWhereInput;
    limit?: number;
};
export type EpisodeUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EpisodeSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EpisodeOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EpisodeUpdateManyMutationInput, Prisma.EpisodeUncheckedUpdateManyInput>;
    where?: Prisma.EpisodeWhereInput;
    limit?: number;
};
export type EpisodeUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EpisodeSelect<ExtArgs> | null;
    omit?: Prisma.EpisodeOmit<ExtArgs> | null;
    where: Prisma.EpisodeWhereUniqueInput;
    create: Prisma.XOR<Prisma.EpisodeCreateInput, Prisma.EpisodeUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EpisodeUpdateInput, Prisma.EpisodeUncheckedUpdateInput>;
};
export type EpisodeDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EpisodeSelect<ExtArgs> | null;
    omit?: Prisma.EpisodeOmit<ExtArgs> | null;
    where: Prisma.EpisodeWhereUniqueInput;
};
export type EpisodeDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EpisodeWhereInput;
    limit?: number;
};
export type EpisodeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EpisodeSelect<ExtArgs> | null;
    omit?: Prisma.EpisodeOmit<ExtArgs> | null;
};
