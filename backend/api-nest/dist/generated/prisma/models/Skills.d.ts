import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SkillsModel = runtime.Types.Result.DefaultSelection<Prisma.$SkillsPayload>;
export type AggregateSkills = {
    _count: SkillsCountAggregateOutputType | null;
    _avg: SkillsAvgAggregateOutputType | null;
    _sum: SkillsSumAggregateOutputType | null;
    _min: SkillsMinAggregateOutputType | null;
    _max: SkillsMaxAggregateOutputType | null;
};
export type SkillsAvgAggregateOutputType = {
    percentage: number | null;
};
export type SkillsSumAggregateOutputType = {
    percentage: number | null;
};
export type SkillsMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    percentage: number | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type SkillsMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    percentage: number | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type SkillsCountAggregateOutputType = {
    id: number;
    name: number;
    percentage: number;
    created_at: number;
    updated_at: number;
    _all: number;
};
export type SkillsAvgAggregateInputType = {
    percentage?: true;
};
export type SkillsSumAggregateInputType = {
    percentage?: true;
};
export type SkillsMinAggregateInputType = {
    id?: true;
    name?: true;
    percentage?: true;
    created_at?: true;
    updated_at?: true;
};
export type SkillsMaxAggregateInputType = {
    id?: true;
    name?: true;
    percentage?: true;
    created_at?: true;
    updated_at?: true;
};
export type SkillsCountAggregateInputType = {
    id?: true;
    name?: true;
    percentage?: true;
    created_at?: true;
    updated_at?: true;
    _all?: true;
};
export type SkillsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SkillsWhereInput;
    orderBy?: Prisma.SkillsOrderByWithRelationInput | Prisma.SkillsOrderByWithRelationInput[];
    cursor?: Prisma.SkillsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SkillsCountAggregateInputType;
    _avg?: SkillsAvgAggregateInputType;
    _sum?: SkillsSumAggregateInputType;
    _min?: SkillsMinAggregateInputType;
    _max?: SkillsMaxAggregateInputType;
};
export type GetSkillsAggregateType<T extends SkillsAggregateArgs> = {
    [P in keyof T & keyof AggregateSkills]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSkills[P]> : Prisma.GetScalarType<T[P], AggregateSkills[P]>;
};
export type SkillsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SkillsWhereInput;
    orderBy?: Prisma.SkillsOrderByWithAggregationInput | Prisma.SkillsOrderByWithAggregationInput[];
    by: Prisma.SkillsScalarFieldEnum[] | Prisma.SkillsScalarFieldEnum;
    having?: Prisma.SkillsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SkillsCountAggregateInputType | true;
    _avg?: SkillsAvgAggregateInputType;
    _sum?: SkillsSumAggregateInputType;
    _min?: SkillsMinAggregateInputType;
    _max?: SkillsMaxAggregateInputType;
};
export type SkillsGroupByOutputType = {
    id: string;
    name: string;
    percentage: number | null;
    created_at: Date;
    updated_at: Date;
    _count: SkillsCountAggregateOutputType | null;
    _avg: SkillsAvgAggregateOutputType | null;
    _sum: SkillsSumAggregateOutputType | null;
    _min: SkillsMinAggregateOutputType | null;
    _max: SkillsMaxAggregateOutputType | null;
};
export type GetSkillsGroupByPayload<T extends SkillsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SkillsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SkillsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SkillsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SkillsGroupByOutputType[P]>;
}>>;
export type SkillsWhereInput = {
    AND?: Prisma.SkillsWhereInput | Prisma.SkillsWhereInput[];
    OR?: Prisma.SkillsWhereInput[];
    NOT?: Prisma.SkillsWhereInput | Prisma.SkillsWhereInput[];
    id?: Prisma.StringFilter<"Skills"> | string;
    name?: Prisma.StringFilter<"Skills"> | string;
    percentage?: Prisma.FloatNullableFilter<"Skills"> | number | null;
    created_at?: Prisma.DateTimeFilter<"Skills"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Skills"> | Date | string;
};
export type SkillsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    percentage?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type SkillsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.SkillsWhereInput | Prisma.SkillsWhereInput[];
    OR?: Prisma.SkillsWhereInput[];
    NOT?: Prisma.SkillsWhereInput | Prisma.SkillsWhereInput[];
    name?: Prisma.StringFilter<"Skills"> | string;
    percentage?: Prisma.FloatNullableFilter<"Skills"> | number | null;
    created_at?: Prisma.DateTimeFilter<"Skills"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Skills"> | Date | string;
}, "id">;
export type SkillsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    percentage?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    _count?: Prisma.SkillsCountOrderByAggregateInput;
    _avg?: Prisma.SkillsAvgOrderByAggregateInput;
    _max?: Prisma.SkillsMaxOrderByAggregateInput;
    _min?: Prisma.SkillsMinOrderByAggregateInput;
    _sum?: Prisma.SkillsSumOrderByAggregateInput;
};
export type SkillsScalarWhereWithAggregatesInput = {
    AND?: Prisma.SkillsScalarWhereWithAggregatesInput | Prisma.SkillsScalarWhereWithAggregatesInput[];
    OR?: Prisma.SkillsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SkillsScalarWhereWithAggregatesInput | Prisma.SkillsScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Skills"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Skills"> | string;
    percentage?: Prisma.FloatNullableWithAggregatesFilter<"Skills"> | number | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"Skills"> | Date | string;
    updated_at?: Prisma.DateTimeWithAggregatesFilter<"Skills"> | Date | string;
};
export type SkillsCreateInput = {
    id?: string;
    name: string;
    percentage?: number | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type SkillsUncheckedCreateInput = {
    id?: string;
    name: string;
    percentage?: number | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type SkillsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    percentage?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SkillsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    percentage?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SkillsCreateManyInput = {
    id?: string;
    name: string;
    percentage?: number | null;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type SkillsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    percentage?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SkillsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    percentage?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SkillsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    percentage?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type SkillsAvgOrderByAggregateInput = {
    percentage?: Prisma.SortOrder;
};
export type SkillsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    percentage?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type SkillsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    percentage?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type SkillsSumOrderByAggregateInput = {
    percentage?: Prisma.SortOrder;
};
export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type SkillsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    percentage?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["skills"]>;
export type SkillsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    percentage?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["skills"]>;
export type SkillsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    percentage?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["skills"]>;
export type SkillsSelectScalar = {
    id?: boolean;
    name?: boolean;
    percentage?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
};
export type SkillsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "percentage" | "created_at" | "updated_at", ExtArgs["result"]["skills"]>;
export type $SkillsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Skills";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        percentage: number | null;
        created_at: Date;
        updated_at: Date;
    }, ExtArgs["result"]["skills"]>;
    composites: {};
};
export type SkillsGetPayload<S extends boolean | null | undefined | SkillsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SkillsPayload, S>;
export type SkillsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SkillsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SkillsCountAggregateInputType | true;
};
export interface SkillsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Skills'];
        meta: {
            name: 'Skills';
        };
    };
    findUnique<T extends SkillsFindUniqueArgs>(args: Prisma.SelectSubset<T, SkillsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SkillsClient<runtime.Types.Result.GetResult<Prisma.$SkillsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SkillsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SkillsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SkillsClient<runtime.Types.Result.GetResult<Prisma.$SkillsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SkillsFindFirstArgs>(args?: Prisma.SelectSubset<T, SkillsFindFirstArgs<ExtArgs>>): Prisma.Prisma__SkillsClient<runtime.Types.Result.GetResult<Prisma.$SkillsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SkillsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SkillsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SkillsClient<runtime.Types.Result.GetResult<Prisma.$SkillsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SkillsFindManyArgs>(args?: Prisma.SelectSubset<T, SkillsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SkillsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SkillsCreateArgs>(args: Prisma.SelectSubset<T, SkillsCreateArgs<ExtArgs>>): Prisma.Prisma__SkillsClient<runtime.Types.Result.GetResult<Prisma.$SkillsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SkillsCreateManyArgs>(args?: Prisma.SelectSubset<T, SkillsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SkillsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SkillsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SkillsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SkillsDeleteArgs>(args: Prisma.SelectSubset<T, SkillsDeleteArgs<ExtArgs>>): Prisma.Prisma__SkillsClient<runtime.Types.Result.GetResult<Prisma.$SkillsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SkillsUpdateArgs>(args: Prisma.SelectSubset<T, SkillsUpdateArgs<ExtArgs>>): Prisma.Prisma__SkillsClient<runtime.Types.Result.GetResult<Prisma.$SkillsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SkillsDeleteManyArgs>(args?: Prisma.SelectSubset<T, SkillsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SkillsUpdateManyArgs>(args: Prisma.SelectSubset<T, SkillsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SkillsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SkillsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SkillsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SkillsUpsertArgs>(args: Prisma.SelectSubset<T, SkillsUpsertArgs<ExtArgs>>): Prisma.Prisma__SkillsClient<runtime.Types.Result.GetResult<Prisma.$SkillsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SkillsCountArgs>(args?: Prisma.Subset<T, SkillsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SkillsCountAggregateOutputType> : number>;
    aggregate<T extends SkillsAggregateArgs>(args: Prisma.Subset<T, SkillsAggregateArgs>): Prisma.PrismaPromise<GetSkillsAggregateType<T>>;
    groupBy<T extends SkillsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SkillsGroupByArgs['orderBy'];
    } : {
        orderBy?: SkillsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SkillsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSkillsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SkillsFieldRefs;
}
export interface Prisma__SkillsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SkillsFieldRefs {
    readonly id: Prisma.FieldRef<"Skills", 'String'>;
    readonly name: Prisma.FieldRef<"Skills", 'String'>;
    readonly percentage: Prisma.FieldRef<"Skills", 'Float'>;
    readonly created_at: Prisma.FieldRef<"Skills", 'DateTime'>;
    readonly updated_at: Prisma.FieldRef<"Skills", 'DateTime'>;
}
export type SkillsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SkillsSelect<ExtArgs> | null;
    omit?: Prisma.SkillsOmit<ExtArgs> | null;
    where: Prisma.SkillsWhereUniqueInput;
};
export type SkillsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SkillsSelect<ExtArgs> | null;
    omit?: Prisma.SkillsOmit<ExtArgs> | null;
    where: Prisma.SkillsWhereUniqueInput;
};
export type SkillsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SkillsSelect<ExtArgs> | null;
    omit?: Prisma.SkillsOmit<ExtArgs> | null;
    where?: Prisma.SkillsWhereInput;
    orderBy?: Prisma.SkillsOrderByWithRelationInput | Prisma.SkillsOrderByWithRelationInput[];
    cursor?: Prisma.SkillsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SkillsScalarFieldEnum | Prisma.SkillsScalarFieldEnum[];
};
export type SkillsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SkillsSelect<ExtArgs> | null;
    omit?: Prisma.SkillsOmit<ExtArgs> | null;
    where?: Prisma.SkillsWhereInput;
    orderBy?: Prisma.SkillsOrderByWithRelationInput | Prisma.SkillsOrderByWithRelationInput[];
    cursor?: Prisma.SkillsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SkillsScalarFieldEnum | Prisma.SkillsScalarFieldEnum[];
};
export type SkillsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SkillsSelect<ExtArgs> | null;
    omit?: Prisma.SkillsOmit<ExtArgs> | null;
    where?: Prisma.SkillsWhereInput;
    orderBy?: Prisma.SkillsOrderByWithRelationInput | Prisma.SkillsOrderByWithRelationInput[];
    cursor?: Prisma.SkillsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SkillsScalarFieldEnum | Prisma.SkillsScalarFieldEnum[];
};
export type SkillsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SkillsSelect<ExtArgs> | null;
    omit?: Prisma.SkillsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SkillsCreateInput, Prisma.SkillsUncheckedCreateInput>;
};
export type SkillsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SkillsCreateManyInput | Prisma.SkillsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SkillsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SkillsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SkillsOmit<ExtArgs> | null;
    data: Prisma.SkillsCreateManyInput | Prisma.SkillsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SkillsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SkillsSelect<ExtArgs> | null;
    omit?: Prisma.SkillsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SkillsUpdateInput, Prisma.SkillsUncheckedUpdateInput>;
    where: Prisma.SkillsWhereUniqueInput;
};
export type SkillsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SkillsUpdateManyMutationInput, Prisma.SkillsUncheckedUpdateManyInput>;
    where?: Prisma.SkillsWhereInput;
    limit?: number;
};
export type SkillsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SkillsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SkillsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SkillsUpdateManyMutationInput, Prisma.SkillsUncheckedUpdateManyInput>;
    where?: Prisma.SkillsWhereInput;
    limit?: number;
};
export type SkillsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SkillsSelect<ExtArgs> | null;
    omit?: Prisma.SkillsOmit<ExtArgs> | null;
    where: Prisma.SkillsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SkillsCreateInput, Prisma.SkillsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SkillsUpdateInput, Prisma.SkillsUncheckedUpdateInput>;
};
export type SkillsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SkillsSelect<ExtArgs> | null;
    omit?: Prisma.SkillsOmit<ExtArgs> | null;
    where: Prisma.SkillsWhereUniqueInput;
};
export type SkillsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SkillsWhereInput;
    limit?: number;
};
export type SkillsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SkillsSelect<ExtArgs> | null;
    omit?: Prisma.SkillsOmit<ExtArgs> | null;
};
