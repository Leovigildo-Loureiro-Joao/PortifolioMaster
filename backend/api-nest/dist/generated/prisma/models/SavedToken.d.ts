import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SavedTokenModel = runtime.Types.Result.DefaultSelection<Prisma.$SavedTokenPayload>;
export type AggregateSavedToken = {
    _count: SavedTokenCountAggregateOutputType | null;
    _avg: SavedTokenAvgAggregateOutputType | null;
    _sum: SavedTokenSumAggregateOutputType | null;
    _min: SavedTokenMinAggregateOutputType | null;
    _max: SavedTokenMaxAggregateOutputType | null;
};
export type SavedTokenAvgAggregateOutputType = {
    attempts: number | null;
};
export type SavedTokenSumAggregateOutputType = {
    attempts: number | null;
};
export type SavedTokenMinAggregateOutputType = {
    id: string | null;
    user_id: string | null;
    expiresAt: Date | null;
    token: string | null;
    purpose: string | null;
    usedAt: Date | null;
    attempts: number | null;
};
export type SavedTokenMaxAggregateOutputType = {
    id: string | null;
    user_id: string | null;
    expiresAt: Date | null;
    token: string | null;
    purpose: string | null;
    usedAt: Date | null;
    attempts: number | null;
};
export type SavedTokenCountAggregateOutputType = {
    id: number;
    user_id: number;
    expiresAt: number;
    token: number;
    purpose: number;
    usedAt: number;
    attempts: number;
    _all: number;
};
export type SavedTokenAvgAggregateInputType = {
    attempts?: true;
};
export type SavedTokenSumAggregateInputType = {
    attempts?: true;
};
export type SavedTokenMinAggregateInputType = {
    id?: true;
    user_id?: true;
    expiresAt?: true;
    token?: true;
    purpose?: true;
    usedAt?: true;
    attempts?: true;
};
export type SavedTokenMaxAggregateInputType = {
    id?: true;
    user_id?: true;
    expiresAt?: true;
    token?: true;
    purpose?: true;
    usedAt?: true;
    attempts?: true;
};
export type SavedTokenCountAggregateInputType = {
    id?: true;
    user_id?: true;
    expiresAt?: true;
    token?: true;
    purpose?: true;
    usedAt?: true;
    attempts?: true;
    _all?: true;
};
export type SavedTokenAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SavedTokenWhereInput;
    orderBy?: Prisma.SavedTokenOrderByWithRelationInput | Prisma.SavedTokenOrderByWithRelationInput[];
    cursor?: Prisma.SavedTokenWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SavedTokenCountAggregateInputType;
    _avg?: SavedTokenAvgAggregateInputType;
    _sum?: SavedTokenSumAggregateInputType;
    _min?: SavedTokenMinAggregateInputType;
    _max?: SavedTokenMaxAggregateInputType;
};
export type GetSavedTokenAggregateType<T extends SavedTokenAggregateArgs> = {
    [P in keyof T & keyof AggregateSavedToken]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSavedToken[P]> : Prisma.GetScalarType<T[P], AggregateSavedToken[P]>;
};
export type SavedTokenGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SavedTokenWhereInput;
    orderBy?: Prisma.SavedTokenOrderByWithAggregationInput | Prisma.SavedTokenOrderByWithAggregationInput[];
    by: Prisma.SavedTokenScalarFieldEnum[] | Prisma.SavedTokenScalarFieldEnum;
    having?: Prisma.SavedTokenScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SavedTokenCountAggregateInputType | true;
    _avg?: SavedTokenAvgAggregateInputType;
    _sum?: SavedTokenSumAggregateInputType;
    _min?: SavedTokenMinAggregateInputType;
    _max?: SavedTokenMaxAggregateInputType;
};
export type SavedTokenGroupByOutputType = {
    id: string;
    user_id: string;
    expiresAt: Date;
    token: string;
    purpose: string;
    usedAt: Date | null;
    attempts: number;
    _count: SavedTokenCountAggregateOutputType | null;
    _avg: SavedTokenAvgAggregateOutputType | null;
    _sum: SavedTokenSumAggregateOutputType | null;
    _min: SavedTokenMinAggregateOutputType | null;
    _max: SavedTokenMaxAggregateOutputType | null;
};
export type GetSavedTokenGroupByPayload<T extends SavedTokenGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SavedTokenGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SavedTokenGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SavedTokenGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SavedTokenGroupByOutputType[P]>;
}>>;
export type SavedTokenWhereInput = {
    AND?: Prisma.SavedTokenWhereInput | Prisma.SavedTokenWhereInput[];
    OR?: Prisma.SavedTokenWhereInput[];
    NOT?: Prisma.SavedTokenWhereInput | Prisma.SavedTokenWhereInput[];
    id?: Prisma.StringFilter<"SavedToken"> | string;
    user_id?: Prisma.StringFilter<"SavedToken"> | string;
    expiresAt?: Prisma.DateTimeFilter<"SavedToken"> | Date | string;
    token?: Prisma.StringFilter<"SavedToken"> | string;
    purpose?: Prisma.StringFilter<"SavedToken"> | string;
    usedAt?: Prisma.DateTimeNullableFilter<"SavedToken"> | Date | string | null;
    attempts?: Prisma.IntFilter<"SavedToken"> | number;
    user?: Prisma.XOR<Prisma.AdminUserScalarRelationFilter, Prisma.AdminUserWhereInput>;
};
export type SavedTokenOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    token?: Prisma.SortOrder;
    purpose?: Prisma.SortOrder;
    usedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    attempts?: Prisma.SortOrder;
    user?: Prisma.AdminUserOrderByWithRelationInput;
};
export type SavedTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.SavedTokenWhereInput | Prisma.SavedTokenWhereInput[];
    OR?: Prisma.SavedTokenWhereInput[];
    NOT?: Prisma.SavedTokenWhereInput | Prisma.SavedTokenWhereInput[];
    user_id?: Prisma.StringFilter<"SavedToken"> | string;
    expiresAt?: Prisma.DateTimeFilter<"SavedToken"> | Date | string;
    token?: Prisma.StringFilter<"SavedToken"> | string;
    purpose?: Prisma.StringFilter<"SavedToken"> | string;
    usedAt?: Prisma.DateTimeNullableFilter<"SavedToken"> | Date | string | null;
    attempts?: Prisma.IntFilter<"SavedToken"> | number;
    user?: Prisma.XOR<Prisma.AdminUserScalarRelationFilter, Prisma.AdminUserWhereInput>;
}, "id">;
export type SavedTokenOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    token?: Prisma.SortOrder;
    purpose?: Prisma.SortOrder;
    usedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    attempts?: Prisma.SortOrder;
    _count?: Prisma.SavedTokenCountOrderByAggregateInput;
    _avg?: Prisma.SavedTokenAvgOrderByAggregateInput;
    _max?: Prisma.SavedTokenMaxOrderByAggregateInput;
    _min?: Prisma.SavedTokenMinOrderByAggregateInput;
    _sum?: Prisma.SavedTokenSumOrderByAggregateInput;
};
export type SavedTokenScalarWhereWithAggregatesInput = {
    AND?: Prisma.SavedTokenScalarWhereWithAggregatesInput | Prisma.SavedTokenScalarWhereWithAggregatesInput[];
    OR?: Prisma.SavedTokenScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SavedTokenScalarWhereWithAggregatesInput | Prisma.SavedTokenScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"SavedToken"> | string;
    user_id?: Prisma.StringWithAggregatesFilter<"SavedToken"> | string;
    expiresAt?: Prisma.DateTimeWithAggregatesFilter<"SavedToken"> | Date | string;
    token?: Prisma.StringWithAggregatesFilter<"SavedToken"> | string;
    purpose?: Prisma.StringWithAggregatesFilter<"SavedToken"> | string;
    usedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"SavedToken"> | Date | string | null;
    attempts?: Prisma.IntWithAggregatesFilter<"SavedToken"> | number;
};
export type SavedTokenCreateInput = {
    id?: string;
    expiresAt: Date | string;
    token: string;
    purpose: string;
    usedAt?: Date | string | null;
    attempts?: number;
    user: Prisma.AdminUserCreateNestedOneWithoutSaced_tokenInput;
};
export type SavedTokenUncheckedCreateInput = {
    id?: string;
    user_id: string;
    expiresAt: Date | string;
    token: string;
    purpose: string;
    usedAt?: Date | string | null;
    attempts?: number;
};
export type SavedTokenUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    token?: Prisma.StringFieldUpdateOperationsInput | string;
    purpose?: Prisma.StringFieldUpdateOperationsInput | string;
    usedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    user?: Prisma.AdminUserUpdateOneRequiredWithoutSaced_tokenNestedInput;
};
export type SavedTokenUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    token?: Prisma.StringFieldUpdateOperationsInput | string;
    purpose?: Prisma.StringFieldUpdateOperationsInput | string;
    usedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type SavedTokenCreateManyInput = {
    id?: string;
    user_id: string;
    expiresAt: Date | string;
    token: string;
    purpose: string;
    usedAt?: Date | string | null;
    attempts?: number;
};
export type SavedTokenUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    token?: Prisma.StringFieldUpdateOperationsInput | string;
    purpose?: Prisma.StringFieldUpdateOperationsInput | string;
    usedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type SavedTokenUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    token?: Prisma.StringFieldUpdateOperationsInput | string;
    purpose?: Prisma.StringFieldUpdateOperationsInput | string;
    usedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type SavedTokenListRelationFilter = {
    every?: Prisma.SavedTokenWhereInput;
    some?: Prisma.SavedTokenWhereInput;
    none?: Prisma.SavedTokenWhereInput;
};
export type SavedTokenOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SavedTokenCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    token?: Prisma.SortOrder;
    purpose?: Prisma.SortOrder;
    usedAt?: Prisma.SortOrder;
    attempts?: Prisma.SortOrder;
};
export type SavedTokenAvgOrderByAggregateInput = {
    attempts?: Prisma.SortOrder;
};
export type SavedTokenMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    token?: Prisma.SortOrder;
    purpose?: Prisma.SortOrder;
    usedAt?: Prisma.SortOrder;
    attempts?: Prisma.SortOrder;
};
export type SavedTokenMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    token?: Prisma.SortOrder;
    purpose?: Prisma.SortOrder;
    usedAt?: Prisma.SortOrder;
    attempts?: Prisma.SortOrder;
};
export type SavedTokenSumOrderByAggregateInput = {
    attempts?: Prisma.SortOrder;
};
export type SavedTokenCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.SavedTokenCreateWithoutUserInput, Prisma.SavedTokenUncheckedCreateWithoutUserInput> | Prisma.SavedTokenCreateWithoutUserInput[] | Prisma.SavedTokenUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SavedTokenCreateOrConnectWithoutUserInput | Prisma.SavedTokenCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.SavedTokenCreateManyUserInputEnvelope;
    connect?: Prisma.SavedTokenWhereUniqueInput | Prisma.SavedTokenWhereUniqueInput[];
};
export type SavedTokenUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.SavedTokenCreateWithoutUserInput, Prisma.SavedTokenUncheckedCreateWithoutUserInput> | Prisma.SavedTokenCreateWithoutUserInput[] | Prisma.SavedTokenUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SavedTokenCreateOrConnectWithoutUserInput | Prisma.SavedTokenCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.SavedTokenCreateManyUserInputEnvelope;
    connect?: Prisma.SavedTokenWhereUniqueInput | Prisma.SavedTokenWhereUniqueInput[];
};
export type SavedTokenUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.SavedTokenCreateWithoutUserInput, Prisma.SavedTokenUncheckedCreateWithoutUserInput> | Prisma.SavedTokenCreateWithoutUserInput[] | Prisma.SavedTokenUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SavedTokenCreateOrConnectWithoutUserInput | Prisma.SavedTokenCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.SavedTokenUpsertWithWhereUniqueWithoutUserInput | Prisma.SavedTokenUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.SavedTokenCreateManyUserInputEnvelope;
    set?: Prisma.SavedTokenWhereUniqueInput | Prisma.SavedTokenWhereUniqueInput[];
    disconnect?: Prisma.SavedTokenWhereUniqueInput | Prisma.SavedTokenWhereUniqueInput[];
    delete?: Prisma.SavedTokenWhereUniqueInput | Prisma.SavedTokenWhereUniqueInput[];
    connect?: Prisma.SavedTokenWhereUniqueInput | Prisma.SavedTokenWhereUniqueInput[];
    update?: Prisma.SavedTokenUpdateWithWhereUniqueWithoutUserInput | Prisma.SavedTokenUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.SavedTokenUpdateManyWithWhereWithoutUserInput | Prisma.SavedTokenUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.SavedTokenScalarWhereInput | Prisma.SavedTokenScalarWhereInput[];
};
export type SavedTokenUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.SavedTokenCreateWithoutUserInput, Prisma.SavedTokenUncheckedCreateWithoutUserInput> | Prisma.SavedTokenCreateWithoutUserInput[] | Prisma.SavedTokenUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SavedTokenCreateOrConnectWithoutUserInput | Prisma.SavedTokenCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.SavedTokenUpsertWithWhereUniqueWithoutUserInput | Prisma.SavedTokenUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.SavedTokenCreateManyUserInputEnvelope;
    set?: Prisma.SavedTokenWhereUniqueInput | Prisma.SavedTokenWhereUniqueInput[];
    disconnect?: Prisma.SavedTokenWhereUniqueInput | Prisma.SavedTokenWhereUniqueInput[];
    delete?: Prisma.SavedTokenWhereUniqueInput | Prisma.SavedTokenWhereUniqueInput[];
    connect?: Prisma.SavedTokenWhereUniqueInput | Prisma.SavedTokenWhereUniqueInput[];
    update?: Prisma.SavedTokenUpdateWithWhereUniqueWithoutUserInput | Prisma.SavedTokenUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.SavedTokenUpdateManyWithWhereWithoutUserInput | Prisma.SavedTokenUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.SavedTokenScalarWhereInput | Prisma.SavedTokenScalarWhereInput[];
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type SavedTokenCreateWithoutUserInput = {
    id?: string;
    expiresAt: Date | string;
    token: string;
    purpose: string;
    usedAt?: Date | string | null;
    attempts?: number;
};
export type SavedTokenUncheckedCreateWithoutUserInput = {
    id?: string;
    expiresAt: Date | string;
    token: string;
    purpose: string;
    usedAt?: Date | string | null;
    attempts?: number;
};
export type SavedTokenCreateOrConnectWithoutUserInput = {
    where: Prisma.SavedTokenWhereUniqueInput;
    create: Prisma.XOR<Prisma.SavedTokenCreateWithoutUserInput, Prisma.SavedTokenUncheckedCreateWithoutUserInput>;
};
export type SavedTokenCreateManyUserInputEnvelope = {
    data: Prisma.SavedTokenCreateManyUserInput | Prisma.SavedTokenCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type SavedTokenUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.SavedTokenWhereUniqueInput;
    update: Prisma.XOR<Prisma.SavedTokenUpdateWithoutUserInput, Prisma.SavedTokenUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.SavedTokenCreateWithoutUserInput, Prisma.SavedTokenUncheckedCreateWithoutUserInput>;
};
export type SavedTokenUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.SavedTokenWhereUniqueInput;
    data: Prisma.XOR<Prisma.SavedTokenUpdateWithoutUserInput, Prisma.SavedTokenUncheckedUpdateWithoutUserInput>;
};
export type SavedTokenUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.SavedTokenScalarWhereInput;
    data: Prisma.XOR<Prisma.SavedTokenUpdateManyMutationInput, Prisma.SavedTokenUncheckedUpdateManyWithoutUserInput>;
};
export type SavedTokenScalarWhereInput = {
    AND?: Prisma.SavedTokenScalarWhereInput | Prisma.SavedTokenScalarWhereInput[];
    OR?: Prisma.SavedTokenScalarWhereInput[];
    NOT?: Prisma.SavedTokenScalarWhereInput | Prisma.SavedTokenScalarWhereInput[];
    id?: Prisma.StringFilter<"SavedToken"> | string;
    user_id?: Prisma.StringFilter<"SavedToken"> | string;
    expiresAt?: Prisma.DateTimeFilter<"SavedToken"> | Date | string;
    token?: Prisma.StringFilter<"SavedToken"> | string;
    purpose?: Prisma.StringFilter<"SavedToken"> | string;
    usedAt?: Prisma.DateTimeNullableFilter<"SavedToken"> | Date | string | null;
    attempts?: Prisma.IntFilter<"SavedToken"> | number;
};
export type SavedTokenCreateManyUserInput = {
    id?: string;
    expiresAt: Date | string;
    token: string;
    purpose: string;
    usedAt?: Date | string | null;
    attempts?: number;
};
export type SavedTokenUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    token?: Prisma.StringFieldUpdateOperationsInput | string;
    purpose?: Prisma.StringFieldUpdateOperationsInput | string;
    usedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type SavedTokenUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    token?: Prisma.StringFieldUpdateOperationsInput | string;
    purpose?: Prisma.StringFieldUpdateOperationsInput | string;
    usedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type SavedTokenUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    token?: Prisma.StringFieldUpdateOperationsInput | string;
    purpose?: Prisma.StringFieldUpdateOperationsInput | string;
    usedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type SavedTokenSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    expiresAt?: boolean;
    token?: boolean;
    purpose?: boolean;
    usedAt?: boolean;
    attempts?: boolean;
    user?: boolean | Prisma.AdminUserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["savedToken"]>;
export type SavedTokenSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    expiresAt?: boolean;
    token?: boolean;
    purpose?: boolean;
    usedAt?: boolean;
    attempts?: boolean;
    user?: boolean | Prisma.AdminUserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["savedToken"]>;
export type SavedTokenSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    expiresAt?: boolean;
    token?: boolean;
    purpose?: boolean;
    usedAt?: boolean;
    attempts?: boolean;
    user?: boolean | Prisma.AdminUserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["savedToken"]>;
export type SavedTokenSelectScalar = {
    id?: boolean;
    user_id?: boolean;
    expiresAt?: boolean;
    token?: boolean;
    purpose?: boolean;
    usedAt?: boolean;
    attempts?: boolean;
};
export type SavedTokenOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "user_id" | "expiresAt" | "token" | "purpose" | "usedAt" | "attempts", ExtArgs["result"]["savedToken"]>;
export type SavedTokenInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.AdminUserDefaultArgs<ExtArgs>;
};
export type SavedTokenIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.AdminUserDefaultArgs<ExtArgs>;
};
export type SavedTokenIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.AdminUserDefaultArgs<ExtArgs>;
};
export type $SavedTokenPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SavedToken";
    objects: {
        user: Prisma.$AdminUserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        user_id: string;
        expiresAt: Date;
        token: string;
        purpose: string;
        usedAt: Date | null;
        attempts: number;
    }, ExtArgs["result"]["savedToken"]>;
    composites: {};
};
export type SavedTokenGetPayload<S extends boolean | null | undefined | SavedTokenDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload, S>;
export type SavedTokenCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SavedTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SavedTokenCountAggregateInputType | true;
};
export interface SavedTokenDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SavedToken'];
        meta: {
            name: 'SavedToken';
        };
    };
    findUnique<T extends SavedTokenFindUniqueArgs>(args: Prisma.SelectSubset<T, SavedTokenFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SavedTokenClient<runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SavedTokenFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SavedTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SavedTokenClient<runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SavedTokenFindFirstArgs>(args?: Prisma.SelectSubset<T, SavedTokenFindFirstArgs<ExtArgs>>): Prisma.Prisma__SavedTokenClient<runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SavedTokenFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SavedTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SavedTokenClient<runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SavedTokenFindManyArgs>(args?: Prisma.SelectSubset<T, SavedTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SavedTokenCreateArgs>(args: Prisma.SelectSubset<T, SavedTokenCreateArgs<ExtArgs>>): Prisma.Prisma__SavedTokenClient<runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SavedTokenCreateManyArgs>(args?: Prisma.SelectSubset<T, SavedTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SavedTokenCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SavedTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SavedTokenDeleteArgs>(args: Prisma.SelectSubset<T, SavedTokenDeleteArgs<ExtArgs>>): Prisma.Prisma__SavedTokenClient<runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SavedTokenUpdateArgs>(args: Prisma.SelectSubset<T, SavedTokenUpdateArgs<ExtArgs>>): Prisma.Prisma__SavedTokenClient<runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SavedTokenDeleteManyArgs>(args?: Prisma.SelectSubset<T, SavedTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SavedTokenUpdateManyArgs>(args: Prisma.SelectSubset<T, SavedTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SavedTokenUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SavedTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SavedTokenUpsertArgs>(args: Prisma.SelectSubset<T, SavedTokenUpsertArgs<ExtArgs>>): Prisma.Prisma__SavedTokenClient<runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SavedTokenCountArgs>(args?: Prisma.Subset<T, SavedTokenCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SavedTokenCountAggregateOutputType> : number>;
    aggregate<T extends SavedTokenAggregateArgs>(args: Prisma.Subset<T, SavedTokenAggregateArgs>): Prisma.PrismaPromise<GetSavedTokenAggregateType<T>>;
    groupBy<T extends SavedTokenGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SavedTokenGroupByArgs['orderBy'];
    } : {
        orderBy?: SavedTokenGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SavedTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSavedTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SavedTokenFieldRefs;
}
export interface Prisma__SavedTokenClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.AdminUserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AdminUserDefaultArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SavedTokenFieldRefs {
    readonly id: Prisma.FieldRef<"SavedToken", 'String'>;
    readonly user_id: Prisma.FieldRef<"SavedToken", 'String'>;
    readonly expiresAt: Prisma.FieldRef<"SavedToken", 'DateTime'>;
    readonly token: Prisma.FieldRef<"SavedToken", 'String'>;
    readonly purpose: Prisma.FieldRef<"SavedToken", 'String'>;
    readonly usedAt: Prisma.FieldRef<"SavedToken", 'DateTime'>;
    readonly attempts: Prisma.FieldRef<"SavedToken", 'Int'>;
}
export type SavedTokenFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SavedTokenSelect<ExtArgs> | null;
    omit?: Prisma.SavedTokenOmit<ExtArgs> | null;
    include?: Prisma.SavedTokenInclude<ExtArgs> | null;
    where: Prisma.SavedTokenWhereUniqueInput;
};
export type SavedTokenFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SavedTokenSelect<ExtArgs> | null;
    omit?: Prisma.SavedTokenOmit<ExtArgs> | null;
    include?: Prisma.SavedTokenInclude<ExtArgs> | null;
    where: Prisma.SavedTokenWhereUniqueInput;
};
export type SavedTokenFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SavedTokenSelect<ExtArgs> | null;
    omit?: Prisma.SavedTokenOmit<ExtArgs> | null;
    include?: Prisma.SavedTokenInclude<ExtArgs> | null;
    where?: Prisma.SavedTokenWhereInput;
    orderBy?: Prisma.SavedTokenOrderByWithRelationInput | Prisma.SavedTokenOrderByWithRelationInput[];
    cursor?: Prisma.SavedTokenWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SavedTokenScalarFieldEnum | Prisma.SavedTokenScalarFieldEnum[];
};
export type SavedTokenFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SavedTokenSelect<ExtArgs> | null;
    omit?: Prisma.SavedTokenOmit<ExtArgs> | null;
    include?: Prisma.SavedTokenInclude<ExtArgs> | null;
    where?: Prisma.SavedTokenWhereInput;
    orderBy?: Prisma.SavedTokenOrderByWithRelationInput | Prisma.SavedTokenOrderByWithRelationInput[];
    cursor?: Prisma.SavedTokenWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SavedTokenScalarFieldEnum | Prisma.SavedTokenScalarFieldEnum[];
};
export type SavedTokenFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SavedTokenSelect<ExtArgs> | null;
    omit?: Prisma.SavedTokenOmit<ExtArgs> | null;
    include?: Prisma.SavedTokenInclude<ExtArgs> | null;
    where?: Prisma.SavedTokenWhereInput;
    orderBy?: Prisma.SavedTokenOrderByWithRelationInput | Prisma.SavedTokenOrderByWithRelationInput[];
    cursor?: Prisma.SavedTokenWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SavedTokenScalarFieldEnum | Prisma.SavedTokenScalarFieldEnum[];
};
export type SavedTokenCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SavedTokenSelect<ExtArgs> | null;
    omit?: Prisma.SavedTokenOmit<ExtArgs> | null;
    include?: Prisma.SavedTokenInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SavedTokenCreateInput, Prisma.SavedTokenUncheckedCreateInput>;
};
export type SavedTokenCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SavedTokenCreateManyInput | Prisma.SavedTokenCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SavedTokenCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SavedTokenSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SavedTokenOmit<ExtArgs> | null;
    data: Prisma.SavedTokenCreateManyInput | Prisma.SavedTokenCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SavedTokenIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SavedTokenUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SavedTokenSelect<ExtArgs> | null;
    omit?: Prisma.SavedTokenOmit<ExtArgs> | null;
    include?: Prisma.SavedTokenInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SavedTokenUpdateInput, Prisma.SavedTokenUncheckedUpdateInput>;
    where: Prisma.SavedTokenWhereUniqueInput;
};
export type SavedTokenUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SavedTokenUpdateManyMutationInput, Prisma.SavedTokenUncheckedUpdateManyInput>;
    where?: Prisma.SavedTokenWhereInput;
    limit?: number;
};
export type SavedTokenUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SavedTokenSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SavedTokenOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SavedTokenUpdateManyMutationInput, Prisma.SavedTokenUncheckedUpdateManyInput>;
    where?: Prisma.SavedTokenWhereInput;
    limit?: number;
    include?: Prisma.SavedTokenIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SavedTokenUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SavedTokenSelect<ExtArgs> | null;
    omit?: Prisma.SavedTokenOmit<ExtArgs> | null;
    include?: Prisma.SavedTokenInclude<ExtArgs> | null;
    where: Prisma.SavedTokenWhereUniqueInput;
    create: Prisma.XOR<Prisma.SavedTokenCreateInput, Prisma.SavedTokenUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SavedTokenUpdateInput, Prisma.SavedTokenUncheckedUpdateInput>;
};
export type SavedTokenDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SavedTokenSelect<ExtArgs> | null;
    omit?: Prisma.SavedTokenOmit<ExtArgs> | null;
    include?: Prisma.SavedTokenInclude<ExtArgs> | null;
    where: Prisma.SavedTokenWhereUniqueInput;
};
export type SavedTokenDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SavedTokenWhereInput;
    limit?: number;
};
export type SavedTokenDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SavedTokenSelect<ExtArgs> | null;
    omit?: Prisma.SavedTokenOmit<ExtArgs> | null;
    include?: Prisma.SavedTokenInclude<ExtArgs> | null;
};
