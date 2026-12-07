import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type GalleryPhotoModel = runtime.Types.Result.DefaultSelection<Prisma.$GalleryPhotoPayload>;
export type AggregateGalleryPhoto = {
    _count: GalleryPhotoCountAggregateOutputType | null;
    _avg: GalleryPhotoAvgAggregateOutputType | null;
    _sum: GalleryPhotoSumAggregateOutputType | null;
    _min: GalleryPhotoMinAggregateOutputType | null;
    _max: GalleryPhotoMaxAggregateOutputType | null;
};
export type GalleryPhotoAvgAggregateOutputType = {
    slot: number | null;
};
export type GalleryPhotoSumAggregateOutputType = {
    slot: number | null;
};
export type GalleryPhotoMinAggregateOutputType = {
    id: string | null;
    slot: number | null;
    image_url: string | null;
    position: string | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type GalleryPhotoMaxAggregateOutputType = {
    id: string | null;
    slot: number | null;
    image_url: string | null;
    position: string | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type GalleryPhotoCountAggregateOutputType = {
    id: number;
    slot: number;
    image_url: number;
    position: number;
    created_at: number;
    updated_at: number;
    _all: number;
};
export type GalleryPhotoAvgAggregateInputType = {
    slot?: true;
};
export type GalleryPhotoSumAggregateInputType = {
    slot?: true;
};
export type GalleryPhotoMinAggregateInputType = {
    id?: true;
    slot?: true;
    image_url?: true;
    position?: true;
    created_at?: true;
    updated_at?: true;
};
export type GalleryPhotoMaxAggregateInputType = {
    id?: true;
    slot?: true;
    image_url?: true;
    position?: true;
    created_at?: true;
    updated_at?: true;
};
export type GalleryPhotoCountAggregateInputType = {
    id?: true;
    slot?: true;
    image_url?: true;
    position?: true;
    created_at?: true;
    updated_at?: true;
    _all?: true;
};
export type GalleryPhotoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GalleryPhotoWhereInput;
    orderBy?: Prisma.GalleryPhotoOrderByWithRelationInput | Prisma.GalleryPhotoOrderByWithRelationInput[];
    cursor?: Prisma.GalleryPhotoWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | GalleryPhotoCountAggregateInputType;
    _avg?: GalleryPhotoAvgAggregateInputType;
    _sum?: GalleryPhotoSumAggregateInputType;
    _min?: GalleryPhotoMinAggregateInputType;
    _max?: GalleryPhotoMaxAggregateInputType;
};
export type GetGalleryPhotoAggregateType<T extends GalleryPhotoAggregateArgs> = {
    [P in keyof T & keyof AggregateGalleryPhoto]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGalleryPhoto[P]> : Prisma.GetScalarType<T[P], AggregateGalleryPhoto[P]>;
};
export type GalleryPhotoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GalleryPhotoWhereInput;
    orderBy?: Prisma.GalleryPhotoOrderByWithAggregationInput | Prisma.GalleryPhotoOrderByWithAggregationInput[];
    by: Prisma.GalleryPhotoScalarFieldEnum[] | Prisma.GalleryPhotoScalarFieldEnum;
    having?: Prisma.GalleryPhotoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: GalleryPhotoCountAggregateInputType | true;
    _avg?: GalleryPhotoAvgAggregateInputType;
    _sum?: GalleryPhotoSumAggregateInputType;
    _min?: GalleryPhotoMinAggregateInputType;
    _max?: GalleryPhotoMaxAggregateInputType;
};
export type GalleryPhotoGroupByOutputType = {
    id: string;
    slot: number;
    image_url: string;
    position: string | null;
    created_at: Date;
    updated_at: Date;
    _count: GalleryPhotoCountAggregateOutputType | null;
    _avg: GalleryPhotoAvgAggregateOutputType | null;
    _sum: GalleryPhotoSumAggregateOutputType | null;
    _min: GalleryPhotoMinAggregateOutputType | null;
    _max: GalleryPhotoMaxAggregateOutputType | null;
};
export type GetGalleryPhotoGroupByPayload<T extends GalleryPhotoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<GalleryPhotoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof GalleryPhotoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], GalleryPhotoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], GalleryPhotoGroupByOutputType[P]>;
}>>;
export type GalleryPhotoWhereInput = {
    AND?: Prisma.GalleryPhotoWhereInput | Prisma.GalleryPhotoWhereInput[];
    OR?: Prisma.GalleryPhotoWhereInput[];
    NOT?: Prisma.GalleryPhotoWhereInput | Prisma.GalleryPhotoWhereInput[];
    id?: Prisma.StringFilter<"GalleryPhoto"> | string;
    slot?: Prisma.IntFilter<"GalleryPhoto"> | number;
    image_url?: Prisma.StringFilter<"GalleryPhoto"> | string;
    position?: Prisma.StringNullableFilter<"GalleryPhoto"> | string | null;
    created_at?: Prisma.DateTimeFilter<"GalleryPhoto"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"GalleryPhoto"> | Date | string;
};
export type GalleryPhotoOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    slot?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    position?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type GalleryPhotoWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    slot?: number;
    AND?: Prisma.GalleryPhotoWhereInput | Prisma.GalleryPhotoWhereInput[];
    OR?: Prisma.GalleryPhotoWhereInput[];
    NOT?: Prisma.GalleryPhotoWhereInput | Prisma.GalleryPhotoWhereInput[];
    image_url?: Prisma.StringFilter<"GalleryPhoto"> | string;
    position?: Prisma.StringNullableFilter<"GalleryPhoto"> | string | null;
    created_at?: Prisma.DateTimeFilter<"GalleryPhoto"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"GalleryPhoto"> | Date | string;
}, "id" | "slot">;
export type GalleryPhotoOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    slot?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    position?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    _count?: Prisma.GalleryPhotoCountOrderByAggregateInput;
    _avg?: Prisma.GalleryPhotoAvgOrderByAggregateInput;
    _max?: Prisma.GalleryPhotoMaxOrderByAggregateInput;
    _min?: Prisma.GalleryPhotoMinOrderByAggregateInput;
    _sum?: Prisma.GalleryPhotoSumOrderByAggregateInput;
};
export type GalleryPhotoScalarWhereWithAggregatesInput = {
    AND?: Prisma.GalleryPhotoScalarWhereWithAggregatesInput | Prisma.GalleryPhotoScalarWhereWithAggregatesInput[];
    OR?: Prisma.GalleryPhotoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.GalleryPhotoScalarWhereWithAggregatesInput | Prisma.GalleryPhotoScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"GalleryPhoto"> | string;
    slot?: Prisma.IntWithAggregatesFilter<"GalleryPhoto"> | number;
    image_url?: Prisma.StringWithAggregatesFilter<"GalleryPhoto"> | string;
    position?: Prisma.StringNullableWithAggregatesFilter<"GalleryPhoto"> | string | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"GalleryPhoto"> | Date | string;
    updated_at?: Prisma.DateTimeWithAggregatesFilter<"GalleryPhoto"> | Date | string;
};
export type GalleryPhotoCreateInput = {
    id?: string;
    slot: number;
    image_url: string;
    position?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type GalleryPhotoUncheckedCreateInput = {
    id?: string;
    slot: number;
    image_url: string;
    position?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type GalleryPhotoUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    image_url?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GalleryPhotoUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    image_url?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GalleryPhotoCreateManyInput = {
    id?: string;
    slot: number;
    image_url: string;
    position?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type GalleryPhotoUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    image_url?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GalleryPhotoUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    image_url?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GalleryPhotoCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    slot?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type GalleryPhotoAvgOrderByAggregateInput = {
    slot?: Prisma.SortOrder;
};
export type GalleryPhotoMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    slot?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type GalleryPhotoMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    slot?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type GalleryPhotoSumOrderByAggregateInput = {
    slot?: Prisma.SortOrder;
};
export type GalleryPhotoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    slot?: boolean;
    image_url?: boolean;
    position?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["galleryPhoto"]>;
export type GalleryPhotoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    slot?: boolean;
    image_url?: boolean;
    position?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["galleryPhoto"]>;
export type GalleryPhotoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    slot?: boolean;
    image_url?: boolean;
    position?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["galleryPhoto"]>;
export type GalleryPhotoSelectScalar = {
    id?: boolean;
    slot?: boolean;
    image_url?: boolean;
    position?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
};
export type GalleryPhotoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "slot" | "image_url" | "position" | "created_at" | "updated_at", ExtArgs["result"]["galleryPhoto"]>;
export type $GalleryPhotoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "GalleryPhoto";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        slot: number;
        image_url: string;
        position: string | null;
        created_at: Date;
        updated_at: Date;
    }, ExtArgs["result"]["galleryPhoto"]>;
    composites: {};
};
export type GalleryPhotoGetPayload<S extends boolean | null | undefined | GalleryPhotoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$GalleryPhotoPayload, S>;
export type GalleryPhotoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<GalleryPhotoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: GalleryPhotoCountAggregateInputType | true;
};
export interface GalleryPhotoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['GalleryPhoto'];
        meta: {
            name: 'GalleryPhoto';
        };
    };
    findUnique<T extends GalleryPhotoFindUniqueArgs>(args: Prisma.SelectSubset<T, GalleryPhotoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__GalleryPhotoClient<runtime.Types.Result.GetResult<Prisma.$GalleryPhotoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends GalleryPhotoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, GalleryPhotoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__GalleryPhotoClient<runtime.Types.Result.GetResult<Prisma.$GalleryPhotoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends GalleryPhotoFindFirstArgs>(args?: Prisma.SelectSubset<T, GalleryPhotoFindFirstArgs<ExtArgs>>): Prisma.Prisma__GalleryPhotoClient<runtime.Types.Result.GetResult<Prisma.$GalleryPhotoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends GalleryPhotoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, GalleryPhotoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__GalleryPhotoClient<runtime.Types.Result.GetResult<Prisma.$GalleryPhotoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends GalleryPhotoFindManyArgs>(args?: Prisma.SelectSubset<T, GalleryPhotoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GalleryPhotoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends GalleryPhotoCreateArgs>(args: Prisma.SelectSubset<T, GalleryPhotoCreateArgs<ExtArgs>>): Prisma.Prisma__GalleryPhotoClient<runtime.Types.Result.GetResult<Prisma.$GalleryPhotoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends GalleryPhotoCreateManyArgs>(args?: Prisma.SelectSubset<T, GalleryPhotoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends GalleryPhotoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, GalleryPhotoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GalleryPhotoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends GalleryPhotoDeleteArgs>(args: Prisma.SelectSubset<T, GalleryPhotoDeleteArgs<ExtArgs>>): Prisma.Prisma__GalleryPhotoClient<runtime.Types.Result.GetResult<Prisma.$GalleryPhotoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends GalleryPhotoUpdateArgs>(args: Prisma.SelectSubset<T, GalleryPhotoUpdateArgs<ExtArgs>>): Prisma.Prisma__GalleryPhotoClient<runtime.Types.Result.GetResult<Prisma.$GalleryPhotoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends GalleryPhotoDeleteManyArgs>(args?: Prisma.SelectSubset<T, GalleryPhotoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends GalleryPhotoUpdateManyArgs>(args: Prisma.SelectSubset<T, GalleryPhotoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends GalleryPhotoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, GalleryPhotoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GalleryPhotoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends GalleryPhotoUpsertArgs>(args: Prisma.SelectSubset<T, GalleryPhotoUpsertArgs<ExtArgs>>): Prisma.Prisma__GalleryPhotoClient<runtime.Types.Result.GetResult<Prisma.$GalleryPhotoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends GalleryPhotoCountArgs>(args?: Prisma.Subset<T, GalleryPhotoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], GalleryPhotoCountAggregateOutputType> : number>;
    aggregate<T extends GalleryPhotoAggregateArgs>(args: Prisma.Subset<T, GalleryPhotoAggregateArgs>): Prisma.PrismaPromise<GetGalleryPhotoAggregateType<T>>;
    groupBy<T extends GalleryPhotoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: GalleryPhotoGroupByArgs['orderBy'];
    } : {
        orderBy?: GalleryPhotoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, GalleryPhotoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGalleryPhotoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: GalleryPhotoFieldRefs;
}
export interface Prisma__GalleryPhotoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface GalleryPhotoFieldRefs {
    readonly id: Prisma.FieldRef<"GalleryPhoto", 'String'>;
    readonly slot: Prisma.FieldRef<"GalleryPhoto", 'Int'>;
    readonly image_url: Prisma.FieldRef<"GalleryPhoto", 'String'>;
    readonly position: Prisma.FieldRef<"GalleryPhoto", 'String'>;
    readonly created_at: Prisma.FieldRef<"GalleryPhoto", 'DateTime'>;
    readonly updated_at: Prisma.FieldRef<"GalleryPhoto", 'DateTime'>;
}
export type GalleryPhotoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GalleryPhotoSelect<ExtArgs> | null;
    omit?: Prisma.GalleryPhotoOmit<ExtArgs> | null;
    where: Prisma.GalleryPhotoWhereUniqueInput;
};
export type GalleryPhotoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GalleryPhotoSelect<ExtArgs> | null;
    omit?: Prisma.GalleryPhotoOmit<ExtArgs> | null;
    where: Prisma.GalleryPhotoWhereUniqueInput;
};
export type GalleryPhotoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GalleryPhotoSelect<ExtArgs> | null;
    omit?: Prisma.GalleryPhotoOmit<ExtArgs> | null;
    where?: Prisma.GalleryPhotoWhereInput;
    orderBy?: Prisma.GalleryPhotoOrderByWithRelationInput | Prisma.GalleryPhotoOrderByWithRelationInput[];
    cursor?: Prisma.GalleryPhotoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GalleryPhotoScalarFieldEnum | Prisma.GalleryPhotoScalarFieldEnum[];
};
export type GalleryPhotoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GalleryPhotoSelect<ExtArgs> | null;
    omit?: Prisma.GalleryPhotoOmit<ExtArgs> | null;
    where?: Prisma.GalleryPhotoWhereInput;
    orderBy?: Prisma.GalleryPhotoOrderByWithRelationInput | Prisma.GalleryPhotoOrderByWithRelationInput[];
    cursor?: Prisma.GalleryPhotoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GalleryPhotoScalarFieldEnum | Prisma.GalleryPhotoScalarFieldEnum[];
};
export type GalleryPhotoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GalleryPhotoSelect<ExtArgs> | null;
    omit?: Prisma.GalleryPhotoOmit<ExtArgs> | null;
    where?: Prisma.GalleryPhotoWhereInput;
    orderBy?: Prisma.GalleryPhotoOrderByWithRelationInput | Prisma.GalleryPhotoOrderByWithRelationInput[];
    cursor?: Prisma.GalleryPhotoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GalleryPhotoScalarFieldEnum | Prisma.GalleryPhotoScalarFieldEnum[];
};
export type GalleryPhotoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GalleryPhotoSelect<ExtArgs> | null;
    omit?: Prisma.GalleryPhotoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GalleryPhotoCreateInput, Prisma.GalleryPhotoUncheckedCreateInput>;
};
export type GalleryPhotoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.GalleryPhotoCreateManyInput | Prisma.GalleryPhotoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GalleryPhotoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GalleryPhotoSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GalleryPhotoOmit<ExtArgs> | null;
    data: Prisma.GalleryPhotoCreateManyInput | Prisma.GalleryPhotoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GalleryPhotoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GalleryPhotoSelect<ExtArgs> | null;
    omit?: Prisma.GalleryPhotoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GalleryPhotoUpdateInput, Prisma.GalleryPhotoUncheckedUpdateInput>;
    where: Prisma.GalleryPhotoWhereUniqueInput;
};
export type GalleryPhotoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.GalleryPhotoUpdateManyMutationInput, Prisma.GalleryPhotoUncheckedUpdateManyInput>;
    where?: Prisma.GalleryPhotoWhereInput;
    limit?: number;
};
export type GalleryPhotoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GalleryPhotoSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GalleryPhotoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GalleryPhotoUpdateManyMutationInput, Prisma.GalleryPhotoUncheckedUpdateManyInput>;
    where?: Prisma.GalleryPhotoWhereInput;
    limit?: number;
};
export type GalleryPhotoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GalleryPhotoSelect<ExtArgs> | null;
    omit?: Prisma.GalleryPhotoOmit<ExtArgs> | null;
    where: Prisma.GalleryPhotoWhereUniqueInput;
    create: Prisma.XOR<Prisma.GalleryPhotoCreateInput, Prisma.GalleryPhotoUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.GalleryPhotoUpdateInput, Prisma.GalleryPhotoUncheckedUpdateInput>;
};
export type GalleryPhotoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GalleryPhotoSelect<ExtArgs> | null;
    omit?: Prisma.GalleryPhotoOmit<ExtArgs> | null;
    where: Prisma.GalleryPhotoWhereUniqueInput;
};
export type GalleryPhotoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GalleryPhotoWhereInput;
    limit?: number;
};
export type GalleryPhotoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GalleryPhotoSelect<ExtArgs> | null;
    omit?: Prisma.GalleryPhotoOmit<ExtArgs> | null;
};
