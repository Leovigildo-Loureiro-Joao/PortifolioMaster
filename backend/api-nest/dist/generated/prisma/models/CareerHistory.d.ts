import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CareerHistoryModel = runtime.Types.Result.DefaultSelection<Prisma.$CareerHistoryPayload>;
export type AggregateCareerHistory = {
    _count: CareerHistoryCountAggregateOutputType | null;
    _min: CareerHistoryMinAggregateOutputType | null;
    _max: CareerHistoryMaxAggregateOutputType | null;
};
export type CareerHistoryMinAggregateOutputType = {
    id: string | null;
    role: string | null;
    company: string | null;
    period: string | null;
    description: string | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type CareerHistoryMaxAggregateOutputType = {
    id: string | null;
    role: string | null;
    company: string | null;
    period: string | null;
    description: string | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type CareerHistoryCountAggregateOutputType = {
    id: number;
    role: number;
    company: number;
    period: number;
    description: number;
    created_at: number;
    updated_at: number;
    _all: number;
};
export type CareerHistoryMinAggregateInputType = {
    id?: true;
    role?: true;
    company?: true;
    period?: true;
    description?: true;
    created_at?: true;
    updated_at?: true;
};
export type CareerHistoryMaxAggregateInputType = {
    id?: true;
    role?: true;
    company?: true;
    period?: true;
    description?: true;
    created_at?: true;
    updated_at?: true;
};
export type CareerHistoryCountAggregateInputType = {
    id?: true;
    role?: true;
    company?: true;
    period?: true;
    description?: true;
    created_at?: true;
    updated_at?: true;
    _all?: true;
};
export type CareerHistoryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CareerHistoryWhereInput;
    orderBy?: Prisma.CareerHistoryOrderByWithRelationInput | Prisma.CareerHistoryOrderByWithRelationInput[];
    cursor?: Prisma.CareerHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CareerHistoryCountAggregateInputType;
    _min?: CareerHistoryMinAggregateInputType;
    _max?: CareerHistoryMaxAggregateInputType;
};
export type GetCareerHistoryAggregateType<T extends CareerHistoryAggregateArgs> = {
    [P in keyof T & keyof AggregateCareerHistory]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCareerHistory[P]> : Prisma.GetScalarType<T[P], AggregateCareerHistory[P]>;
};
export type CareerHistoryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CareerHistoryWhereInput;
    orderBy?: Prisma.CareerHistoryOrderByWithAggregationInput | Prisma.CareerHistoryOrderByWithAggregationInput[];
    by: Prisma.CareerHistoryScalarFieldEnum[] | Prisma.CareerHistoryScalarFieldEnum;
    having?: Prisma.CareerHistoryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CareerHistoryCountAggregateInputType | true;
    _min?: CareerHistoryMinAggregateInputType;
    _max?: CareerHistoryMaxAggregateInputType;
};
export type CareerHistoryGroupByOutputType = {
    id: string;
    role: string;
    company: string | null;
    period: string | null;
    description: string | null;
    created_at: Date;
    updated_at: Date;
    _count: CareerHistoryCountAggregateOutputType | null;
    _min: CareerHistoryMinAggregateOutputType | null;
    _max: CareerHistoryMaxAggregateOutputType | null;
};
export type GetCareerHistoryGroupByPayload<T extends CareerHistoryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CareerHistoryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CareerHistoryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CareerHistoryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CareerHistoryGroupByOutputType[P]>;
}>>;
export type CareerHistoryWhereInput = {
    AND?: Prisma.CareerHistoryWhereInput | Prisma.CareerHistoryWhereInput[];
    OR?: Prisma.CareerHistoryWhereInput[];
    NOT?: Prisma.CareerHistoryWhereInput | Prisma.CareerHistoryWhereInput[];
    id?: Prisma.StringFilter<"CareerHistory"> | string;
    role?: Prisma.StringFilter<"CareerHistory"> | string;
    company?: Prisma.StringNullableFilter<"CareerHistory"> | string | null;
    period?: Prisma.StringNullableFilter<"CareerHistory"> | string | null;
    description?: Prisma.StringNullableFilter<"CareerHistory"> | string | null;
    created_at?: Prisma.DateTimeFilter<"CareerHistory"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"CareerHistory"> | Date | string;
};
export type CareerHistoryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    company?: Prisma.SortOrderInput | Prisma.SortOrder;
    period?: Prisma.SortOrderInput | Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CareerHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.CareerHistoryWhereInput | Prisma.CareerHistoryWhereInput[];
    OR?: Prisma.CareerHistoryWhereInput[];
    NOT?: Prisma.CareerHistoryWhereInput | Prisma.CareerHistoryWhereInput[];
    role?: Prisma.StringFilter<"CareerHistory"> | string;
    company?: Prisma.StringNullableFilter<"CareerHistory"> | string | null;
    period?: Prisma.StringNullableFilter<"CareerHistory"> | string | null;
    description?: Prisma.StringNullableFilter<"CareerHistory"> | string | null;
    created_at?: Prisma.DateTimeFilter<"CareerHistory"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"CareerHistory"> | Date | string;
}, "id">;
export type CareerHistoryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    company?: Prisma.SortOrderInput | Prisma.SortOrder;
    period?: Prisma.SortOrderInput | Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    _count?: Prisma.CareerHistoryCountOrderByAggregateInput;
    _max?: Prisma.CareerHistoryMaxOrderByAggregateInput;
    _min?: Prisma.CareerHistoryMinOrderByAggregateInput;
};
export type CareerHistoryScalarWhereWithAggregatesInput = {
    AND?: Prisma.CareerHistoryScalarWhereWithAggregatesInput | Prisma.CareerHistoryScalarWhereWithAggregatesInput[];
    OR?: Prisma.CareerHistoryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CareerHistoryScalarWhereWithAggregatesInput | Prisma.CareerHistoryScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"CareerHistory"> | string;
    role?: Prisma.StringWithAggregatesFilter<"CareerHistory"> | string;
    company?: Prisma.StringNullableWithAggregatesFilter<"CareerHistory"> | string | null;
    period?: Prisma.StringNullableWithAggregatesFilter<"CareerHistory"> | string | null;
    description?: Prisma.StringNullableWithAggregatesFilter<"CareerHistory"> | string | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"CareerHistory"> | Date | string;
    updated_at?: Prisma.DateTimeWithAggregatesFilter<"CareerHistory"> | Date | string;
};
export type CareerHistoryCreateInput = {
    id?: string;
    role: string;
    company?: string | null;
    period?: string | null;
    description?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CareerHistoryUncheckedCreateInput = {
    id?: string;
    role: string;
    company?: string | null;
    period?: string | null;
    description?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CareerHistoryUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    company?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    period?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CareerHistoryUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    company?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    period?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CareerHistoryCreateManyInput = {
    id?: string;
    role: string;
    company?: string | null;
    period?: string | null;
    description?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CareerHistoryUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    company?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    period?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CareerHistoryUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    company?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    period?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CareerHistoryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    company?: Prisma.SortOrder;
    period?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CareerHistoryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    company?: Prisma.SortOrder;
    period?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CareerHistoryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    company?: Prisma.SortOrder;
    period?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CareerHistorySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    role?: boolean;
    company?: boolean;
    period?: boolean;
    description?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["careerHistory"]>;
export type CareerHistorySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    role?: boolean;
    company?: boolean;
    period?: boolean;
    description?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["careerHistory"]>;
export type CareerHistorySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    role?: boolean;
    company?: boolean;
    period?: boolean;
    description?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["careerHistory"]>;
export type CareerHistorySelectScalar = {
    id?: boolean;
    role?: boolean;
    company?: boolean;
    period?: boolean;
    description?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
};
export type CareerHistoryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "role" | "company" | "period" | "description" | "created_at" | "updated_at", ExtArgs["result"]["careerHistory"]>;
export type $CareerHistoryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CareerHistory";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        role: string;
        company: string | null;
        period: string | null;
        description: string | null;
        created_at: Date;
        updated_at: Date;
    }, ExtArgs["result"]["careerHistory"]>;
    composites: {};
};
export type CareerHistoryGetPayload<S extends boolean | null | undefined | CareerHistoryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CareerHistoryPayload, S>;
export type CareerHistoryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CareerHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CareerHistoryCountAggregateInputType | true;
};
export interface CareerHistoryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CareerHistory'];
        meta: {
            name: 'CareerHistory';
        };
    };
    findUnique<T extends CareerHistoryFindUniqueArgs>(args: Prisma.SelectSubset<T, CareerHistoryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CareerHistoryClient<runtime.Types.Result.GetResult<Prisma.$CareerHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CareerHistoryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CareerHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CareerHistoryClient<runtime.Types.Result.GetResult<Prisma.$CareerHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CareerHistoryFindFirstArgs>(args?: Prisma.SelectSubset<T, CareerHistoryFindFirstArgs<ExtArgs>>): Prisma.Prisma__CareerHistoryClient<runtime.Types.Result.GetResult<Prisma.$CareerHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CareerHistoryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CareerHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CareerHistoryClient<runtime.Types.Result.GetResult<Prisma.$CareerHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CareerHistoryFindManyArgs>(args?: Prisma.SelectSubset<T, CareerHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CareerHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CareerHistoryCreateArgs>(args: Prisma.SelectSubset<T, CareerHistoryCreateArgs<ExtArgs>>): Prisma.Prisma__CareerHistoryClient<runtime.Types.Result.GetResult<Prisma.$CareerHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CareerHistoryCreateManyArgs>(args?: Prisma.SelectSubset<T, CareerHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CareerHistoryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CareerHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CareerHistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CareerHistoryDeleteArgs>(args: Prisma.SelectSubset<T, CareerHistoryDeleteArgs<ExtArgs>>): Prisma.Prisma__CareerHistoryClient<runtime.Types.Result.GetResult<Prisma.$CareerHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CareerHistoryUpdateArgs>(args: Prisma.SelectSubset<T, CareerHistoryUpdateArgs<ExtArgs>>): Prisma.Prisma__CareerHistoryClient<runtime.Types.Result.GetResult<Prisma.$CareerHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CareerHistoryDeleteManyArgs>(args?: Prisma.SelectSubset<T, CareerHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CareerHistoryUpdateManyArgs>(args: Prisma.SelectSubset<T, CareerHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CareerHistoryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CareerHistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CareerHistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CareerHistoryUpsertArgs>(args: Prisma.SelectSubset<T, CareerHistoryUpsertArgs<ExtArgs>>): Prisma.Prisma__CareerHistoryClient<runtime.Types.Result.GetResult<Prisma.$CareerHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CareerHistoryCountArgs>(args?: Prisma.Subset<T, CareerHistoryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CareerHistoryCountAggregateOutputType> : number>;
    aggregate<T extends CareerHistoryAggregateArgs>(args: Prisma.Subset<T, CareerHistoryAggregateArgs>): Prisma.PrismaPromise<GetCareerHistoryAggregateType<T>>;
    groupBy<T extends CareerHistoryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CareerHistoryGroupByArgs['orderBy'];
    } : {
        orderBy?: CareerHistoryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CareerHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCareerHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CareerHistoryFieldRefs;
}
export interface Prisma__CareerHistoryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CareerHistoryFieldRefs {
    readonly id: Prisma.FieldRef<"CareerHistory", 'String'>;
    readonly role: Prisma.FieldRef<"CareerHistory", 'String'>;
    readonly company: Prisma.FieldRef<"CareerHistory", 'String'>;
    readonly period: Prisma.FieldRef<"CareerHistory", 'String'>;
    readonly description: Prisma.FieldRef<"CareerHistory", 'String'>;
    readonly created_at: Prisma.FieldRef<"CareerHistory", 'DateTime'>;
    readonly updated_at: Prisma.FieldRef<"CareerHistory", 'DateTime'>;
}
export type CareerHistoryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CareerHistorySelect<ExtArgs> | null;
    omit?: Prisma.CareerHistoryOmit<ExtArgs> | null;
    where: Prisma.CareerHistoryWhereUniqueInput;
};
export type CareerHistoryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CareerHistorySelect<ExtArgs> | null;
    omit?: Prisma.CareerHistoryOmit<ExtArgs> | null;
    where: Prisma.CareerHistoryWhereUniqueInput;
};
export type CareerHistoryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CareerHistorySelect<ExtArgs> | null;
    omit?: Prisma.CareerHistoryOmit<ExtArgs> | null;
    where?: Prisma.CareerHistoryWhereInput;
    orderBy?: Prisma.CareerHistoryOrderByWithRelationInput | Prisma.CareerHistoryOrderByWithRelationInput[];
    cursor?: Prisma.CareerHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CareerHistoryScalarFieldEnum | Prisma.CareerHistoryScalarFieldEnum[];
};
export type CareerHistoryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CareerHistorySelect<ExtArgs> | null;
    omit?: Prisma.CareerHistoryOmit<ExtArgs> | null;
    where?: Prisma.CareerHistoryWhereInput;
    orderBy?: Prisma.CareerHistoryOrderByWithRelationInput | Prisma.CareerHistoryOrderByWithRelationInput[];
    cursor?: Prisma.CareerHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CareerHistoryScalarFieldEnum | Prisma.CareerHistoryScalarFieldEnum[];
};
export type CareerHistoryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CareerHistorySelect<ExtArgs> | null;
    omit?: Prisma.CareerHistoryOmit<ExtArgs> | null;
    where?: Prisma.CareerHistoryWhereInput;
    orderBy?: Prisma.CareerHistoryOrderByWithRelationInput | Prisma.CareerHistoryOrderByWithRelationInput[];
    cursor?: Prisma.CareerHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CareerHistoryScalarFieldEnum | Prisma.CareerHistoryScalarFieldEnum[];
};
export type CareerHistoryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CareerHistorySelect<ExtArgs> | null;
    omit?: Prisma.CareerHistoryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CareerHistoryCreateInput, Prisma.CareerHistoryUncheckedCreateInput>;
};
export type CareerHistoryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CareerHistoryCreateManyInput | Prisma.CareerHistoryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CareerHistoryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CareerHistorySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CareerHistoryOmit<ExtArgs> | null;
    data: Prisma.CareerHistoryCreateManyInput | Prisma.CareerHistoryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CareerHistoryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CareerHistorySelect<ExtArgs> | null;
    omit?: Prisma.CareerHistoryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CareerHistoryUpdateInput, Prisma.CareerHistoryUncheckedUpdateInput>;
    where: Prisma.CareerHistoryWhereUniqueInput;
};
export type CareerHistoryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CareerHistoryUpdateManyMutationInput, Prisma.CareerHistoryUncheckedUpdateManyInput>;
    where?: Prisma.CareerHistoryWhereInput;
    limit?: number;
};
export type CareerHistoryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CareerHistorySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CareerHistoryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CareerHistoryUpdateManyMutationInput, Prisma.CareerHistoryUncheckedUpdateManyInput>;
    where?: Prisma.CareerHistoryWhereInput;
    limit?: number;
};
export type CareerHistoryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CareerHistorySelect<ExtArgs> | null;
    omit?: Prisma.CareerHistoryOmit<ExtArgs> | null;
    where: Prisma.CareerHistoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.CareerHistoryCreateInput, Prisma.CareerHistoryUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CareerHistoryUpdateInput, Prisma.CareerHistoryUncheckedUpdateInput>;
};
export type CareerHistoryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CareerHistorySelect<ExtArgs> | null;
    omit?: Prisma.CareerHistoryOmit<ExtArgs> | null;
    where: Prisma.CareerHistoryWhereUniqueInput;
};
export type CareerHistoryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CareerHistoryWhereInput;
    limit?: number;
};
export type CareerHistoryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CareerHistorySelect<ExtArgs> | null;
    omit?: Prisma.CareerHistoryOmit<ExtArgs> | null;
};
