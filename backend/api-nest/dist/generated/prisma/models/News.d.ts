import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type NewsModel = runtime.Types.Result.DefaultSelection<Prisma.$NewsPayload>;
export type AggregateNews = {
    _count: NewsCountAggregateOutputType | null;
    _min: NewsMinAggregateOutputType | null;
    _max: NewsMaxAggregateOutputType | null;
};
export type NewsMinAggregateOutputType = {
    id: string | null;
    title: string | null;
    source_name: string | null;
    description: string | null;
    published_at: Date | null;
    thumbnail_url: string | null;
    capa: string | null;
    external_link: string | null;
    category: string | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type NewsMaxAggregateOutputType = {
    id: string | null;
    title: string | null;
    source_name: string | null;
    description: string | null;
    published_at: Date | null;
    thumbnail_url: string | null;
    capa: string | null;
    external_link: string | null;
    category: string | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type NewsCountAggregateOutputType = {
    id: number;
    title: number;
    source_name: number;
    description: number;
    published_at: number;
    thumbnail_url: number;
    capa: number;
    external_link: number;
    category: number;
    created_at: number;
    updated_at: number;
    _all: number;
};
export type NewsMinAggregateInputType = {
    id?: true;
    title?: true;
    source_name?: true;
    description?: true;
    published_at?: true;
    thumbnail_url?: true;
    capa?: true;
    external_link?: true;
    category?: true;
    created_at?: true;
    updated_at?: true;
};
export type NewsMaxAggregateInputType = {
    id?: true;
    title?: true;
    source_name?: true;
    description?: true;
    published_at?: true;
    thumbnail_url?: true;
    capa?: true;
    external_link?: true;
    category?: true;
    created_at?: true;
    updated_at?: true;
};
export type NewsCountAggregateInputType = {
    id?: true;
    title?: true;
    source_name?: true;
    description?: true;
    published_at?: true;
    thumbnail_url?: true;
    capa?: true;
    external_link?: true;
    category?: true;
    created_at?: true;
    updated_at?: true;
    _all?: true;
};
export type NewsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NewsWhereInput;
    orderBy?: Prisma.NewsOrderByWithRelationInput | Prisma.NewsOrderByWithRelationInput[];
    cursor?: Prisma.NewsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | NewsCountAggregateInputType;
    _min?: NewsMinAggregateInputType;
    _max?: NewsMaxAggregateInputType;
};
export type GetNewsAggregateType<T extends NewsAggregateArgs> = {
    [P in keyof T & keyof AggregateNews]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateNews[P]> : Prisma.GetScalarType<T[P], AggregateNews[P]>;
};
export type NewsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NewsWhereInput;
    orderBy?: Prisma.NewsOrderByWithAggregationInput | Prisma.NewsOrderByWithAggregationInput[];
    by: Prisma.NewsScalarFieldEnum[] | Prisma.NewsScalarFieldEnum;
    having?: Prisma.NewsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: NewsCountAggregateInputType | true;
    _min?: NewsMinAggregateInputType;
    _max?: NewsMaxAggregateInputType;
};
export type NewsGroupByOutputType = {
    id: string;
    title: string;
    source_name: string | null;
    description: string | null;
    published_at: Date | null;
    thumbnail_url: string | null;
    capa: string | null;
    external_link: string | null;
    category: string | null;
    created_at: Date;
    updated_at: Date;
    _count: NewsCountAggregateOutputType | null;
    _min: NewsMinAggregateOutputType | null;
    _max: NewsMaxAggregateOutputType | null;
};
export type GetNewsGroupByPayload<T extends NewsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<NewsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof NewsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], NewsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], NewsGroupByOutputType[P]>;
}>>;
export type NewsWhereInput = {
    AND?: Prisma.NewsWhereInput | Prisma.NewsWhereInput[];
    OR?: Prisma.NewsWhereInput[];
    NOT?: Prisma.NewsWhereInput | Prisma.NewsWhereInput[];
    id?: Prisma.StringFilter<"News"> | string;
    title?: Prisma.StringFilter<"News"> | string;
    source_name?: Prisma.StringNullableFilter<"News"> | string | null;
    description?: Prisma.StringNullableFilter<"News"> | string | null;
    published_at?: Prisma.DateTimeNullableFilter<"News"> | Date | string | null;
    thumbnail_url?: Prisma.StringNullableFilter<"News"> | string | null;
    capa?: Prisma.StringNullableFilter<"News"> | string | null;
    external_link?: Prisma.StringNullableFilter<"News"> | string | null;
    category?: Prisma.StringNullableFilter<"News"> | string | null;
    created_at?: Prisma.DateTimeFilter<"News"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"News"> | Date | string;
};
export type NewsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    source_name?: Prisma.SortOrderInput | Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    published_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    thumbnail_url?: Prisma.SortOrderInput | Prisma.SortOrder;
    capa?: Prisma.SortOrderInput | Prisma.SortOrder;
    external_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    category?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type NewsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.NewsWhereInput | Prisma.NewsWhereInput[];
    OR?: Prisma.NewsWhereInput[];
    NOT?: Prisma.NewsWhereInput | Prisma.NewsWhereInput[];
    title?: Prisma.StringFilter<"News"> | string;
    source_name?: Prisma.StringNullableFilter<"News"> | string | null;
    description?: Prisma.StringNullableFilter<"News"> | string | null;
    published_at?: Prisma.DateTimeNullableFilter<"News"> | Date | string | null;
    thumbnail_url?: Prisma.StringNullableFilter<"News"> | string | null;
    capa?: Prisma.StringNullableFilter<"News"> | string | null;
    external_link?: Prisma.StringNullableFilter<"News"> | string | null;
    category?: Prisma.StringNullableFilter<"News"> | string | null;
    created_at?: Prisma.DateTimeFilter<"News"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"News"> | Date | string;
}, "id">;
export type NewsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    source_name?: Prisma.SortOrderInput | Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    published_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    thumbnail_url?: Prisma.SortOrderInput | Prisma.SortOrder;
    capa?: Prisma.SortOrderInput | Prisma.SortOrder;
    external_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    category?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    _count?: Prisma.NewsCountOrderByAggregateInput;
    _max?: Prisma.NewsMaxOrderByAggregateInput;
    _min?: Prisma.NewsMinOrderByAggregateInput;
};
export type NewsScalarWhereWithAggregatesInput = {
    AND?: Prisma.NewsScalarWhereWithAggregatesInput | Prisma.NewsScalarWhereWithAggregatesInput[];
    OR?: Prisma.NewsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.NewsScalarWhereWithAggregatesInput | Prisma.NewsScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"News"> | string;
    title?: Prisma.StringWithAggregatesFilter<"News"> | string;
    source_name?: Prisma.StringNullableWithAggregatesFilter<"News"> | string | null;
    description?: Prisma.StringNullableWithAggregatesFilter<"News"> | string | null;
    published_at?: Prisma.DateTimeNullableWithAggregatesFilter<"News"> | Date | string | null;
    thumbnail_url?: Prisma.StringNullableWithAggregatesFilter<"News"> | string | null;
    capa?: Prisma.StringNullableWithAggregatesFilter<"News"> | string | null;
    external_link?: Prisma.StringNullableWithAggregatesFilter<"News"> | string | null;
    category?: Prisma.StringNullableWithAggregatesFilter<"News"> | string | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"News"> | Date | string;
    updated_at?: Prisma.DateTimeWithAggregatesFilter<"News"> | Date | string;
};
export type NewsCreateInput = {
    id?: string;
    title: string;
    source_name?: string | null;
    description?: string | null;
    published_at?: Date | string | null;
    thumbnail_url?: string | null;
    capa?: string | null;
    external_link?: string | null;
    category?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type NewsUncheckedCreateInput = {
    id?: string;
    title: string;
    source_name?: string | null;
    description?: string | null;
    published_at?: Date | string | null;
    thumbnail_url?: string | null;
    capa?: string | null;
    external_link?: string | null;
    category?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type NewsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    source_name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    thumbnail_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    external_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type NewsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    source_name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    thumbnail_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    external_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type NewsCreateManyInput = {
    id?: string;
    title: string;
    source_name?: string | null;
    description?: string | null;
    published_at?: Date | string | null;
    thumbnail_url?: string | null;
    capa?: string | null;
    external_link?: string | null;
    category?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type NewsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    source_name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    thumbnail_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    external_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type NewsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    source_name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    thumbnail_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    external_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type NewsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    source_name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    published_at?: Prisma.SortOrder;
    thumbnail_url?: Prisma.SortOrder;
    capa?: Prisma.SortOrder;
    external_link?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type NewsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    source_name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    published_at?: Prisma.SortOrder;
    thumbnail_url?: Prisma.SortOrder;
    capa?: Prisma.SortOrder;
    external_link?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type NewsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    source_name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    published_at?: Prisma.SortOrder;
    thumbnail_url?: Prisma.SortOrder;
    capa?: Prisma.SortOrder;
    external_link?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type NewsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    source_name?: boolean;
    description?: boolean;
    published_at?: boolean;
    thumbnail_url?: boolean;
    capa?: boolean;
    external_link?: boolean;
    category?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["news"]>;
export type NewsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    source_name?: boolean;
    description?: boolean;
    published_at?: boolean;
    thumbnail_url?: boolean;
    capa?: boolean;
    external_link?: boolean;
    category?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["news"]>;
export type NewsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    source_name?: boolean;
    description?: boolean;
    published_at?: boolean;
    thumbnail_url?: boolean;
    capa?: boolean;
    external_link?: boolean;
    category?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["news"]>;
export type NewsSelectScalar = {
    id?: boolean;
    title?: boolean;
    source_name?: boolean;
    description?: boolean;
    published_at?: boolean;
    thumbnail_url?: boolean;
    capa?: boolean;
    external_link?: boolean;
    category?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
};
export type NewsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "title" | "source_name" | "description" | "published_at" | "thumbnail_url" | "capa" | "external_link" | "category" | "created_at" | "updated_at", ExtArgs["result"]["news"]>;
export type $NewsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "News";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        title: string;
        source_name: string | null;
        description: string | null;
        published_at: Date | null;
        thumbnail_url: string | null;
        capa: string | null;
        external_link: string | null;
        category: string | null;
        created_at: Date;
        updated_at: Date;
    }, ExtArgs["result"]["news"]>;
    composites: {};
};
export type NewsGetPayload<S extends boolean | null | undefined | NewsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$NewsPayload, S>;
export type NewsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<NewsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: NewsCountAggregateInputType | true;
};
export interface NewsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['News'];
        meta: {
            name: 'News';
        };
    };
    findUnique<T extends NewsFindUniqueArgs>(args: Prisma.SelectSubset<T, NewsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__NewsClient<runtime.Types.Result.GetResult<Prisma.$NewsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends NewsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, NewsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__NewsClient<runtime.Types.Result.GetResult<Prisma.$NewsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends NewsFindFirstArgs>(args?: Prisma.SelectSubset<T, NewsFindFirstArgs<ExtArgs>>): Prisma.Prisma__NewsClient<runtime.Types.Result.GetResult<Prisma.$NewsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends NewsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, NewsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__NewsClient<runtime.Types.Result.GetResult<Prisma.$NewsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends NewsFindManyArgs>(args?: Prisma.SelectSubset<T, NewsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NewsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends NewsCreateArgs>(args: Prisma.SelectSubset<T, NewsCreateArgs<ExtArgs>>): Prisma.Prisma__NewsClient<runtime.Types.Result.GetResult<Prisma.$NewsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends NewsCreateManyArgs>(args?: Prisma.SelectSubset<T, NewsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends NewsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, NewsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NewsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends NewsDeleteArgs>(args: Prisma.SelectSubset<T, NewsDeleteArgs<ExtArgs>>): Prisma.Prisma__NewsClient<runtime.Types.Result.GetResult<Prisma.$NewsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends NewsUpdateArgs>(args: Prisma.SelectSubset<T, NewsUpdateArgs<ExtArgs>>): Prisma.Prisma__NewsClient<runtime.Types.Result.GetResult<Prisma.$NewsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends NewsDeleteManyArgs>(args?: Prisma.SelectSubset<T, NewsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends NewsUpdateManyArgs>(args: Prisma.SelectSubset<T, NewsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends NewsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, NewsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NewsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends NewsUpsertArgs>(args: Prisma.SelectSubset<T, NewsUpsertArgs<ExtArgs>>): Prisma.Prisma__NewsClient<runtime.Types.Result.GetResult<Prisma.$NewsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends NewsCountArgs>(args?: Prisma.Subset<T, NewsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], NewsCountAggregateOutputType> : number>;
    aggregate<T extends NewsAggregateArgs>(args: Prisma.Subset<T, NewsAggregateArgs>): Prisma.PrismaPromise<GetNewsAggregateType<T>>;
    groupBy<T extends NewsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: NewsGroupByArgs['orderBy'];
    } : {
        orderBy?: NewsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, NewsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNewsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: NewsFieldRefs;
}
export interface Prisma__NewsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface NewsFieldRefs {
    readonly id: Prisma.FieldRef<"News", 'String'>;
    readonly title: Prisma.FieldRef<"News", 'String'>;
    readonly source_name: Prisma.FieldRef<"News", 'String'>;
    readonly description: Prisma.FieldRef<"News", 'String'>;
    readonly published_at: Prisma.FieldRef<"News", 'DateTime'>;
    readonly thumbnail_url: Prisma.FieldRef<"News", 'String'>;
    readonly capa: Prisma.FieldRef<"News", 'String'>;
    readonly external_link: Prisma.FieldRef<"News", 'String'>;
    readonly category: Prisma.FieldRef<"News", 'String'>;
    readonly created_at: Prisma.FieldRef<"News", 'DateTime'>;
    readonly updated_at: Prisma.FieldRef<"News", 'DateTime'>;
}
export type NewsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewsSelect<ExtArgs> | null;
    omit?: Prisma.NewsOmit<ExtArgs> | null;
    where: Prisma.NewsWhereUniqueInput;
};
export type NewsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewsSelect<ExtArgs> | null;
    omit?: Prisma.NewsOmit<ExtArgs> | null;
    where: Prisma.NewsWhereUniqueInput;
};
export type NewsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewsSelect<ExtArgs> | null;
    omit?: Prisma.NewsOmit<ExtArgs> | null;
    where?: Prisma.NewsWhereInput;
    orderBy?: Prisma.NewsOrderByWithRelationInput | Prisma.NewsOrderByWithRelationInput[];
    cursor?: Prisma.NewsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NewsScalarFieldEnum | Prisma.NewsScalarFieldEnum[];
};
export type NewsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewsSelect<ExtArgs> | null;
    omit?: Prisma.NewsOmit<ExtArgs> | null;
    where?: Prisma.NewsWhereInput;
    orderBy?: Prisma.NewsOrderByWithRelationInput | Prisma.NewsOrderByWithRelationInput[];
    cursor?: Prisma.NewsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NewsScalarFieldEnum | Prisma.NewsScalarFieldEnum[];
};
export type NewsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewsSelect<ExtArgs> | null;
    omit?: Prisma.NewsOmit<ExtArgs> | null;
    where?: Prisma.NewsWhereInput;
    orderBy?: Prisma.NewsOrderByWithRelationInput | Prisma.NewsOrderByWithRelationInput[];
    cursor?: Prisma.NewsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NewsScalarFieldEnum | Prisma.NewsScalarFieldEnum[];
};
export type NewsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewsSelect<ExtArgs> | null;
    omit?: Prisma.NewsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.NewsCreateInput, Prisma.NewsUncheckedCreateInput>;
};
export type NewsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.NewsCreateManyInput | Prisma.NewsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type NewsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.NewsOmit<ExtArgs> | null;
    data: Prisma.NewsCreateManyInput | Prisma.NewsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type NewsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewsSelect<ExtArgs> | null;
    omit?: Prisma.NewsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.NewsUpdateInput, Prisma.NewsUncheckedUpdateInput>;
    where: Prisma.NewsWhereUniqueInput;
};
export type NewsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.NewsUpdateManyMutationInput, Prisma.NewsUncheckedUpdateManyInput>;
    where?: Prisma.NewsWhereInput;
    limit?: number;
};
export type NewsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.NewsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.NewsUpdateManyMutationInput, Prisma.NewsUncheckedUpdateManyInput>;
    where?: Prisma.NewsWhereInput;
    limit?: number;
};
export type NewsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewsSelect<ExtArgs> | null;
    omit?: Prisma.NewsOmit<ExtArgs> | null;
    where: Prisma.NewsWhereUniqueInput;
    create: Prisma.XOR<Prisma.NewsCreateInput, Prisma.NewsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.NewsUpdateInput, Prisma.NewsUncheckedUpdateInput>;
};
export type NewsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewsSelect<ExtArgs> | null;
    omit?: Prisma.NewsOmit<ExtArgs> | null;
    where: Prisma.NewsWhereUniqueInput;
};
export type NewsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NewsWhereInput;
    limit?: number;
};
export type NewsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NewsSelect<ExtArgs> | null;
    omit?: Prisma.NewsOmit<ExtArgs> | null;
};
