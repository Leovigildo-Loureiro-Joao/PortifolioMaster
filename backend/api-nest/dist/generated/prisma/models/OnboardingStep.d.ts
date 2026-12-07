import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type OnboardingStepModel = runtime.Types.Result.DefaultSelection<Prisma.$OnboardingStepPayload>;
export type AggregateOnboardingStep = {
    _count: OnboardingStepCountAggregateOutputType | null;
    _avg: OnboardingStepAvgAggregateOutputType | null;
    _sum: OnboardingStepSumAggregateOutputType | null;
    _min: OnboardingStepMinAggregateOutputType | null;
    _max: OnboardingStepMaxAggregateOutputType | null;
};
export type OnboardingStepAvgAggregateOutputType = {
    order: number | null;
};
export type OnboardingStepSumAggregateOutputType = {
    order: number | null;
};
export type OnboardingStepMinAggregateOutputType = {
    id: string | null;
    tourId: string | null;
    key: string | null;
    order: number | null;
    target: string | null;
    title: string | null;
    description: string | null;
    side: string | null;
};
export type OnboardingStepMaxAggregateOutputType = {
    id: string | null;
    tourId: string | null;
    key: string | null;
    order: number | null;
    target: string | null;
    title: string | null;
    description: string | null;
    side: string | null;
};
export type OnboardingStepCountAggregateOutputType = {
    id: number;
    tourId: number;
    key: number;
    order: number;
    target: number;
    title: number;
    description: number;
    side: number;
    config: number;
    _all: number;
};
export type OnboardingStepAvgAggregateInputType = {
    order?: true;
};
export type OnboardingStepSumAggregateInputType = {
    order?: true;
};
export type OnboardingStepMinAggregateInputType = {
    id?: true;
    tourId?: true;
    key?: true;
    order?: true;
    target?: true;
    title?: true;
    description?: true;
    side?: true;
};
export type OnboardingStepMaxAggregateInputType = {
    id?: true;
    tourId?: true;
    key?: true;
    order?: true;
    target?: true;
    title?: true;
    description?: true;
    side?: true;
};
export type OnboardingStepCountAggregateInputType = {
    id?: true;
    tourId?: true;
    key?: true;
    order?: true;
    target?: true;
    title?: true;
    description?: true;
    side?: true;
    config?: true;
    _all?: true;
};
export type OnboardingStepAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OnboardingStepWhereInput;
    orderBy?: Prisma.OnboardingStepOrderByWithRelationInput | Prisma.OnboardingStepOrderByWithRelationInput[];
    cursor?: Prisma.OnboardingStepWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | OnboardingStepCountAggregateInputType;
    _avg?: OnboardingStepAvgAggregateInputType;
    _sum?: OnboardingStepSumAggregateInputType;
    _min?: OnboardingStepMinAggregateInputType;
    _max?: OnboardingStepMaxAggregateInputType;
};
export type GetOnboardingStepAggregateType<T extends OnboardingStepAggregateArgs> = {
    [P in keyof T & keyof AggregateOnboardingStep]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateOnboardingStep[P]> : Prisma.GetScalarType<T[P], AggregateOnboardingStep[P]>;
};
export type OnboardingStepGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OnboardingStepWhereInput;
    orderBy?: Prisma.OnboardingStepOrderByWithAggregationInput | Prisma.OnboardingStepOrderByWithAggregationInput[];
    by: Prisma.OnboardingStepScalarFieldEnum[] | Prisma.OnboardingStepScalarFieldEnum;
    having?: Prisma.OnboardingStepScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: OnboardingStepCountAggregateInputType | true;
    _avg?: OnboardingStepAvgAggregateInputType;
    _sum?: OnboardingStepSumAggregateInputType;
    _min?: OnboardingStepMinAggregateInputType;
    _max?: OnboardingStepMaxAggregateInputType;
};
export type OnboardingStepGroupByOutputType = {
    id: string;
    tourId: string;
    key: string;
    order: number;
    target: string;
    title: string;
    description: string;
    side: string | null;
    config: runtime.JsonValue | null;
    _count: OnboardingStepCountAggregateOutputType | null;
    _avg: OnboardingStepAvgAggregateOutputType | null;
    _sum: OnboardingStepSumAggregateOutputType | null;
    _min: OnboardingStepMinAggregateOutputType | null;
    _max: OnboardingStepMaxAggregateOutputType | null;
};
export type GetOnboardingStepGroupByPayload<T extends OnboardingStepGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<OnboardingStepGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof OnboardingStepGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], OnboardingStepGroupByOutputType[P]> : Prisma.GetScalarType<T[P], OnboardingStepGroupByOutputType[P]>;
}>>;
export type OnboardingStepWhereInput = {
    AND?: Prisma.OnboardingStepWhereInput | Prisma.OnboardingStepWhereInput[];
    OR?: Prisma.OnboardingStepWhereInput[];
    NOT?: Prisma.OnboardingStepWhereInput | Prisma.OnboardingStepWhereInput[];
    id?: Prisma.StringFilter<"OnboardingStep"> | string;
    tourId?: Prisma.StringFilter<"OnboardingStep"> | string;
    key?: Prisma.StringFilter<"OnboardingStep"> | string;
    order?: Prisma.IntFilter<"OnboardingStep"> | number;
    target?: Prisma.StringFilter<"OnboardingStep"> | string;
    title?: Prisma.StringFilter<"OnboardingStep"> | string;
    description?: Prisma.StringFilter<"OnboardingStep"> | string;
    side?: Prisma.StringNullableFilter<"OnboardingStep"> | string | null;
    config?: Prisma.JsonNullableFilter<"OnboardingStep">;
    tour?: Prisma.XOR<Prisma.OnboardingTourScalarRelationFilter, Prisma.OnboardingTourWhereInput>;
};
export type OnboardingStepOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tourId?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    order?: Prisma.SortOrder;
    target?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    side?: Prisma.SortOrderInput | Prisma.SortOrder;
    config?: Prisma.SortOrderInput | Prisma.SortOrder;
    tour?: Prisma.OnboardingTourOrderByWithRelationInput;
};
export type OnboardingStepWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    tourId_key?: Prisma.OnboardingStepTourIdKeyCompoundUniqueInput;
    tourId_order?: Prisma.OnboardingStepTourIdOrderCompoundUniqueInput;
    AND?: Prisma.OnboardingStepWhereInput | Prisma.OnboardingStepWhereInput[];
    OR?: Prisma.OnboardingStepWhereInput[];
    NOT?: Prisma.OnboardingStepWhereInput | Prisma.OnboardingStepWhereInput[];
    tourId?: Prisma.StringFilter<"OnboardingStep"> | string;
    key?: Prisma.StringFilter<"OnboardingStep"> | string;
    order?: Prisma.IntFilter<"OnboardingStep"> | number;
    target?: Prisma.StringFilter<"OnboardingStep"> | string;
    title?: Prisma.StringFilter<"OnboardingStep"> | string;
    description?: Prisma.StringFilter<"OnboardingStep"> | string;
    side?: Prisma.StringNullableFilter<"OnboardingStep"> | string | null;
    config?: Prisma.JsonNullableFilter<"OnboardingStep">;
    tour?: Prisma.XOR<Prisma.OnboardingTourScalarRelationFilter, Prisma.OnboardingTourWhereInput>;
}, "id" | "tourId_key" | "tourId_order">;
export type OnboardingStepOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tourId?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    order?: Prisma.SortOrder;
    target?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    side?: Prisma.SortOrderInput | Prisma.SortOrder;
    config?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.OnboardingStepCountOrderByAggregateInput;
    _avg?: Prisma.OnboardingStepAvgOrderByAggregateInput;
    _max?: Prisma.OnboardingStepMaxOrderByAggregateInput;
    _min?: Prisma.OnboardingStepMinOrderByAggregateInput;
    _sum?: Prisma.OnboardingStepSumOrderByAggregateInput;
};
export type OnboardingStepScalarWhereWithAggregatesInput = {
    AND?: Prisma.OnboardingStepScalarWhereWithAggregatesInput | Prisma.OnboardingStepScalarWhereWithAggregatesInput[];
    OR?: Prisma.OnboardingStepScalarWhereWithAggregatesInput[];
    NOT?: Prisma.OnboardingStepScalarWhereWithAggregatesInput | Prisma.OnboardingStepScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"OnboardingStep"> | string;
    tourId?: Prisma.StringWithAggregatesFilter<"OnboardingStep"> | string;
    key?: Prisma.StringWithAggregatesFilter<"OnboardingStep"> | string;
    order?: Prisma.IntWithAggregatesFilter<"OnboardingStep"> | number;
    target?: Prisma.StringWithAggregatesFilter<"OnboardingStep"> | string;
    title?: Prisma.StringWithAggregatesFilter<"OnboardingStep"> | string;
    description?: Prisma.StringWithAggregatesFilter<"OnboardingStep"> | string;
    side?: Prisma.StringNullableWithAggregatesFilter<"OnboardingStep"> | string | null;
    config?: Prisma.JsonNullableWithAggregatesFilter<"OnboardingStep">;
};
export type OnboardingStepCreateInput = {
    id?: string;
    key: string;
    order: number;
    target: string;
    title: string;
    description: string;
    side?: string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    tour: Prisma.OnboardingTourCreateNestedOneWithoutStepsInput;
};
export type OnboardingStepUncheckedCreateInput = {
    id?: string;
    tourId: string;
    key: string;
    order: number;
    target: string;
    title: string;
    description: string;
    side?: string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type OnboardingStepUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    target?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    side?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    tour?: Prisma.OnboardingTourUpdateOneRequiredWithoutStepsNestedInput;
};
export type OnboardingStepUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tourId?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    target?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    side?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type OnboardingStepCreateManyInput = {
    id?: string;
    tourId: string;
    key: string;
    order: number;
    target: string;
    title: string;
    description: string;
    side?: string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type OnboardingStepUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    target?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    side?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type OnboardingStepUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tourId?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    target?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    side?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type OnboardingStepListRelationFilter = {
    every?: Prisma.OnboardingStepWhereInput;
    some?: Prisma.OnboardingStepWhereInput;
    none?: Prisma.OnboardingStepWhereInput;
};
export type OnboardingStepOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type OnboardingStepTourIdKeyCompoundUniqueInput = {
    tourId: string;
    key: string;
};
export type OnboardingStepTourIdOrderCompoundUniqueInput = {
    tourId: string;
    order: number;
};
export type OnboardingStepCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tourId?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    order?: Prisma.SortOrder;
    target?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    side?: Prisma.SortOrder;
    config?: Prisma.SortOrder;
};
export type OnboardingStepAvgOrderByAggregateInput = {
    order?: Prisma.SortOrder;
};
export type OnboardingStepMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tourId?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    order?: Prisma.SortOrder;
    target?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    side?: Prisma.SortOrder;
};
export type OnboardingStepMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tourId?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    order?: Prisma.SortOrder;
    target?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    side?: Prisma.SortOrder;
};
export type OnboardingStepSumOrderByAggregateInput = {
    order?: Prisma.SortOrder;
};
export type OnboardingStepCreateNestedManyWithoutTourInput = {
    create?: Prisma.XOR<Prisma.OnboardingStepCreateWithoutTourInput, Prisma.OnboardingStepUncheckedCreateWithoutTourInput> | Prisma.OnboardingStepCreateWithoutTourInput[] | Prisma.OnboardingStepUncheckedCreateWithoutTourInput[];
    connectOrCreate?: Prisma.OnboardingStepCreateOrConnectWithoutTourInput | Prisma.OnboardingStepCreateOrConnectWithoutTourInput[];
    createMany?: Prisma.OnboardingStepCreateManyTourInputEnvelope;
    connect?: Prisma.OnboardingStepWhereUniqueInput | Prisma.OnboardingStepWhereUniqueInput[];
};
export type OnboardingStepUncheckedCreateNestedManyWithoutTourInput = {
    create?: Prisma.XOR<Prisma.OnboardingStepCreateWithoutTourInput, Prisma.OnboardingStepUncheckedCreateWithoutTourInput> | Prisma.OnboardingStepCreateWithoutTourInput[] | Prisma.OnboardingStepUncheckedCreateWithoutTourInput[];
    connectOrCreate?: Prisma.OnboardingStepCreateOrConnectWithoutTourInput | Prisma.OnboardingStepCreateOrConnectWithoutTourInput[];
    createMany?: Prisma.OnboardingStepCreateManyTourInputEnvelope;
    connect?: Prisma.OnboardingStepWhereUniqueInput | Prisma.OnboardingStepWhereUniqueInput[];
};
export type OnboardingStepUpdateManyWithoutTourNestedInput = {
    create?: Prisma.XOR<Prisma.OnboardingStepCreateWithoutTourInput, Prisma.OnboardingStepUncheckedCreateWithoutTourInput> | Prisma.OnboardingStepCreateWithoutTourInput[] | Prisma.OnboardingStepUncheckedCreateWithoutTourInput[];
    connectOrCreate?: Prisma.OnboardingStepCreateOrConnectWithoutTourInput | Prisma.OnboardingStepCreateOrConnectWithoutTourInput[];
    upsert?: Prisma.OnboardingStepUpsertWithWhereUniqueWithoutTourInput | Prisma.OnboardingStepUpsertWithWhereUniqueWithoutTourInput[];
    createMany?: Prisma.OnboardingStepCreateManyTourInputEnvelope;
    set?: Prisma.OnboardingStepWhereUniqueInput | Prisma.OnboardingStepWhereUniqueInput[];
    disconnect?: Prisma.OnboardingStepWhereUniqueInput | Prisma.OnboardingStepWhereUniqueInput[];
    delete?: Prisma.OnboardingStepWhereUniqueInput | Prisma.OnboardingStepWhereUniqueInput[];
    connect?: Prisma.OnboardingStepWhereUniqueInput | Prisma.OnboardingStepWhereUniqueInput[];
    update?: Prisma.OnboardingStepUpdateWithWhereUniqueWithoutTourInput | Prisma.OnboardingStepUpdateWithWhereUniqueWithoutTourInput[];
    updateMany?: Prisma.OnboardingStepUpdateManyWithWhereWithoutTourInput | Prisma.OnboardingStepUpdateManyWithWhereWithoutTourInput[];
    deleteMany?: Prisma.OnboardingStepScalarWhereInput | Prisma.OnboardingStepScalarWhereInput[];
};
export type OnboardingStepUncheckedUpdateManyWithoutTourNestedInput = {
    create?: Prisma.XOR<Prisma.OnboardingStepCreateWithoutTourInput, Prisma.OnboardingStepUncheckedCreateWithoutTourInput> | Prisma.OnboardingStepCreateWithoutTourInput[] | Prisma.OnboardingStepUncheckedCreateWithoutTourInput[];
    connectOrCreate?: Prisma.OnboardingStepCreateOrConnectWithoutTourInput | Prisma.OnboardingStepCreateOrConnectWithoutTourInput[];
    upsert?: Prisma.OnboardingStepUpsertWithWhereUniqueWithoutTourInput | Prisma.OnboardingStepUpsertWithWhereUniqueWithoutTourInput[];
    createMany?: Prisma.OnboardingStepCreateManyTourInputEnvelope;
    set?: Prisma.OnboardingStepWhereUniqueInput | Prisma.OnboardingStepWhereUniqueInput[];
    disconnect?: Prisma.OnboardingStepWhereUniqueInput | Prisma.OnboardingStepWhereUniqueInput[];
    delete?: Prisma.OnboardingStepWhereUniqueInput | Prisma.OnboardingStepWhereUniqueInput[];
    connect?: Prisma.OnboardingStepWhereUniqueInput | Prisma.OnboardingStepWhereUniqueInput[];
    update?: Prisma.OnboardingStepUpdateWithWhereUniqueWithoutTourInput | Prisma.OnboardingStepUpdateWithWhereUniqueWithoutTourInput[];
    updateMany?: Prisma.OnboardingStepUpdateManyWithWhereWithoutTourInput | Prisma.OnboardingStepUpdateManyWithWhereWithoutTourInput[];
    deleteMany?: Prisma.OnboardingStepScalarWhereInput | Prisma.OnboardingStepScalarWhereInput[];
};
export type OnboardingStepCreateWithoutTourInput = {
    id?: string;
    key: string;
    order: number;
    target: string;
    title: string;
    description: string;
    side?: string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type OnboardingStepUncheckedCreateWithoutTourInput = {
    id?: string;
    key: string;
    order: number;
    target: string;
    title: string;
    description: string;
    side?: string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type OnboardingStepCreateOrConnectWithoutTourInput = {
    where: Prisma.OnboardingStepWhereUniqueInput;
    create: Prisma.XOR<Prisma.OnboardingStepCreateWithoutTourInput, Prisma.OnboardingStepUncheckedCreateWithoutTourInput>;
};
export type OnboardingStepCreateManyTourInputEnvelope = {
    data: Prisma.OnboardingStepCreateManyTourInput | Prisma.OnboardingStepCreateManyTourInput[];
    skipDuplicates?: boolean;
};
export type OnboardingStepUpsertWithWhereUniqueWithoutTourInput = {
    where: Prisma.OnboardingStepWhereUniqueInput;
    update: Prisma.XOR<Prisma.OnboardingStepUpdateWithoutTourInput, Prisma.OnboardingStepUncheckedUpdateWithoutTourInput>;
    create: Prisma.XOR<Prisma.OnboardingStepCreateWithoutTourInput, Prisma.OnboardingStepUncheckedCreateWithoutTourInput>;
};
export type OnboardingStepUpdateWithWhereUniqueWithoutTourInput = {
    where: Prisma.OnboardingStepWhereUniqueInput;
    data: Prisma.XOR<Prisma.OnboardingStepUpdateWithoutTourInput, Prisma.OnboardingStepUncheckedUpdateWithoutTourInput>;
};
export type OnboardingStepUpdateManyWithWhereWithoutTourInput = {
    where: Prisma.OnboardingStepScalarWhereInput;
    data: Prisma.XOR<Prisma.OnboardingStepUpdateManyMutationInput, Prisma.OnboardingStepUncheckedUpdateManyWithoutTourInput>;
};
export type OnboardingStepScalarWhereInput = {
    AND?: Prisma.OnboardingStepScalarWhereInput | Prisma.OnboardingStepScalarWhereInput[];
    OR?: Prisma.OnboardingStepScalarWhereInput[];
    NOT?: Prisma.OnboardingStepScalarWhereInput | Prisma.OnboardingStepScalarWhereInput[];
    id?: Prisma.StringFilter<"OnboardingStep"> | string;
    tourId?: Prisma.StringFilter<"OnboardingStep"> | string;
    key?: Prisma.StringFilter<"OnboardingStep"> | string;
    order?: Prisma.IntFilter<"OnboardingStep"> | number;
    target?: Prisma.StringFilter<"OnboardingStep"> | string;
    title?: Prisma.StringFilter<"OnboardingStep"> | string;
    description?: Prisma.StringFilter<"OnboardingStep"> | string;
    side?: Prisma.StringNullableFilter<"OnboardingStep"> | string | null;
    config?: Prisma.JsonNullableFilter<"OnboardingStep">;
};
export type OnboardingStepCreateManyTourInput = {
    id?: string;
    key: string;
    order: number;
    target: string;
    title: string;
    description: string;
    side?: string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type OnboardingStepUpdateWithoutTourInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    target?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    side?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type OnboardingStepUncheckedUpdateWithoutTourInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    target?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    side?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type OnboardingStepUncheckedUpdateManyWithoutTourInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    order?: Prisma.IntFieldUpdateOperationsInput | number;
    target?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    side?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    config?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type OnboardingStepSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tourId?: boolean;
    key?: boolean;
    order?: boolean;
    target?: boolean;
    title?: boolean;
    description?: boolean;
    side?: boolean;
    config?: boolean;
    tour?: boolean | Prisma.OnboardingTourDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["onboardingStep"]>;
export type OnboardingStepSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tourId?: boolean;
    key?: boolean;
    order?: boolean;
    target?: boolean;
    title?: boolean;
    description?: boolean;
    side?: boolean;
    config?: boolean;
    tour?: boolean | Prisma.OnboardingTourDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["onboardingStep"]>;
export type OnboardingStepSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tourId?: boolean;
    key?: boolean;
    order?: boolean;
    target?: boolean;
    title?: boolean;
    description?: boolean;
    side?: boolean;
    config?: boolean;
    tour?: boolean | Prisma.OnboardingTourDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["onboardingStep"]>;
export type OnboardingStepSelectScalar = {
    id?: boolean;
    tourId?: boolean;
    key?: boolean;
    order?: boolean;
    target?: boolean;
    title?: boolean;
    description?: boolean;
    side?: boolean;
    config?: boolean;
};
export type OnboardingStepOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tourId" | "key" | "order" | "target" | "title" | "description" | "side" | "config", ExtArgs["result"]["onboardingStep"]>;
export type OnboardingStepInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tour?: boolean | Prisma.OnboardingTourDefaultArgs<ExtArgs>;
};
export type OnboardingStepIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tour?: boolean | Prisma.OnboardingTourDefaultArgs<ExtArgs>;
};
export type OnboardingStepIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tour?: boolean | Prisma.OnboardingTourDefaultArgs<ExtArgs>;
};
export type $OnboardingStepPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "OnboardingStep";
    objects: {
        tour: Prisma.$OnboardingTourPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tourId: string;
        key: string;
        order: number;
        target: string;
        title: string;
        description: string;
        side: string | null;
        config: runtime.JsonValue | null;
    }, ExtArgs["result"]["onboardingStep"]>;
    composites: {};
};
export type OnboardingStepGetPayload<S extends boolean | null | undefined | OnboardingStepDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload, S>;
export type OnboardingStepCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<OnboardingStepFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: OnboardingStepCountAggregateInputType | true;
};
export interface OnboardingStepDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['OnboardingStep'];
        meta: {
            name: 'OnboardingStep';
        };
    };
    findUnique<T extends OnboardingStepFindUniqueArgs>(args: Prisma.SelectSubset<T, OnboardingStepFindUniqueArgs<ExtArgs>>): Prisma.Prisma__OnboardingStepClient<runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends OnboardingStepFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, OnboardingStepFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__OnboardingStepClient<runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends OnboardingStepFindFirstArgs>(args?: Prisma.SelectSubset<T, OnboardingStepFindFirstArgs<ExtArgs>>): Prisma.Prisma__OnboardingStepClient<runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends OnboardingStepFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, OnboardingStepFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__OnboardingStepClient<runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends OnboardingStepFindManyArgs>(args?: Prisma.SelectSubset<T, OnboardingStepFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends OnboardingStepCreateArgs>(args: Prisma.SelectSubset<T, OnboardingStepCreateArgs<ExtArgs>>): Prisma.Prisma__OnboardingStepClient<runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends OnboardingStepCreateManyArgs>(args?: Prisma.SelectSubset<T, OnboardingStepCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends OnboardingStepCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, OnboardingStepCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends OnboardingStepDeleteArgs>(args: Prisma.SelectSubset<T, OnboardingStepDeleteArgs<ExtArgs>>): Prisma.Prisma__OnboardingStepClient<runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends OnboardingStepUpdateArgs>(args: Prisma.SelectSubset<T, OnboardingStepUpdateArgs<ExtArgs>>): Prisma.Prisma__OnboardingStepClient<runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends OnboardingStepDeleteManyArgs>(args?: Prisma.SelectSubset<T, OnboardingStepDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends OnboardingStepUpdateManyArgs>(args: Prisma.SelectSubset<T, OnboardingStepUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends OnboardingStepUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, OnboardingStepUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends OnboardingStepUpsertArgs>(args: Prisma.SelectSubset<T, OnboardingStepUpsertArgs<ExtArgs>>): Prisma.Prisma__OnboardingStepClient<runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends OnboardingStepCountArgs>(args?: Prisma.Subset<T, OnboardingStepCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], OnboardingStepCountAggregateOutputType> : number>;
    aggregate<T extends OnboardingStepAggregateArgs>(args: Prisma.Subset<T, OnboardingStepAggregateArgs>): Prisma.PrismaPromise<GetOnboardingStepAggregateType<T>>;
    groupBy<T extends OnboardingStepGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: OnboardingStepGroupByArgs['orderBy'];
    } : {
        orderBy?: OnboardingStepGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, OnboardingStepGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOnboardingStepGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: OnboardingStepFieldRefs;
}
export interface Prisma__OnboardingStepClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tour<T extends Prisma.OnboardingTourDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.OnboardingTourDefaultArgs<ExtArgs>>): Prisma.Prisma__OnboardingTourClient<runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface OnboardingStepFieldRefs {
    readonly id: Prisma.FieldRef<"OnboardingStep", 'String'>;
    readonly tourId: Prisma.FieldRef<"OnboardingStep", 'String'>;
    readonly key: Prisma.FieldRef<"OnboardingStep", 'String'>;
    readonly order: Prisma.FieldRef<"OnboardingStep", 'Int'>;
    readonly target: Prisma.FieldRef<"OnboardingStep", 'String'>;
    readonly title: Prisma.FieldRef<"OnboardingStep", 'String'>;
    readonly description: Prisma.FieldRef<"OnboardingStep", 'String'>;
    readonly side: Prisma.FieldRef<"OnboardingStep", 'String'>;
    readonly config: Prisma.FieldRef<"OnboardingStep", 'Json'>;
}
export type OnboardingStepFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingStepSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingStepOmit<ExtArgs> | null;
    include?: Prisma.OnboardingStepInclude<ExtArgs> | null;
    where: Prisma.OnboardingStepWhereUniqueInput;
};
export type OnboardingStepFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingStepSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingStepOmit<ExtArgs> | null;
    include?: Prisma.OnboardingStepInclude<ExtArgs> | null;
    where: Prisma.OnboardingStepWhereUniqueInput;
};
export type OnboardingStepFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingStepSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingStepOmit<ExtArgs> | null;
    include?: Prisma.OnboardingStepInclude<ExtArgs> | null;
    where?: Prisma.OnboardingStepWhereInput;
    orderBy?: Prisma.OnboardingStepOrderByWithRelationInput | Prisma.OnboardingStepOrderByWithRelationInput[];
    cursor?: Prisma.OnboardingStepWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OnboardingStepScalarFieldEnum | Prisma.OnboardingStepScalarFieldEnum[];
};
export type OnboardingStepFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingStepSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingStepOmit<ExtArgs> | null;
    include?: Prisma.OnboardingStepInclude<ExtArgs> | null;
    where?: Prisma.OnboardingStepWhereInput;
    orderBy?: Prisma.OnboardingStepOrderByWithRelationInput | Prisma.OnboardingStepOrderByWithRelationInput[];
    cursor?: Prisma.OnboardingStepWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OnboardingStepScalarFieldEnum | Prisma.OnboardingStepScalarFieldEnum[];
};
export type OnboardingStepFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingStepSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingStepOmit<ExtArgs> | null;
    include?: Prisma.OnboardingStepInclude<ExtArgs> | null;
    where?: Prisma.OnboardingStepWhereInput;
    orderBy?: Prisma.OnboardingStepOrderByWithRelationInput | Prisma.OnboardingStepOrderByWithRelationInput[];
    cursor?: Prisma.OnboardingStepWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OnboardingStepScalarFieldEnum | Prisma.OnboardingStepScalarFieldEnum[];
};
export type OnboardingStepCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingStepSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingStepOmit<ExtArgs> | null;
    include?: Prisma.OnboardingStepInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OnboardingStepCreateInput, Prisma.OnboardingStepUncheckedCreateInput>;
};
export type OnboardingStepCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.OnboardingStepCreateManyInput | Prisma.OnboardingStepCreateManyInput[];
    skipDuplicates?: boolean;
};
export type OnboardingStepCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingStepSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.OnboardingStepOmit<ExtArgs> | null;
    data: Prisma.OnboardingStepCreateManyInput | Prisma.OnboardingStepCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.OnboardingStepIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type OnboardingStepUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingStepSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingStepOmit<ExtArgs> | null;
    include?: Prisma.OnboardingStepInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OnboardingStepUpdateInput, Prisma.OnboardingStepUncheckedUpdateInput>;
    where: Prisma.OnboardingStepWhereUniqueInput;
};
export type OnboardingStepUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.OnboardingStepUpdateManyMutationInput, Prisma.OnboardingStepUncheckedUpdateManyInput>;
    where?: Prisma.OnboardingStepWhereInput;
    limit?: number;
};
export type OnboardingStepUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingStepSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.OnboardingStepOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OnboardingStepUpdateManyMutationInput, Prisma.OnboardingStepUncheckedUpdateManyInput>;
    where?: Prisma.OnboardingStepWhereInput;
    limit?: number;
    include?: Prisma.OnboardingStepIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type OnboardingStepUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingStepSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingStepOmit<ExtArgs> | null;
    include?: Prisma.OnboardingStepInclude<ExtArgs> | null;
    where: Prisma.OnboardingStepWhereUniqueInput;
    create: Prisma.XOR<Prisma.OnboardingStepCreateInput, Prisma.OnboardingStepUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.OnboardingStepUpdateInput, Prisma.OnboardingStepUncheckedUpdateInput>;
};
export type OnboardingStepDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingStepSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingStepOmit<ExtArgs> | null;
    include?: Prisma.OnboardingStepInclude<ExtArgs> | null;
    where: Prisma.OnboardingStepWhereUniqueInput;
};
export type OnboardingStepDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OnboardingStepWhereInput;
    limit?: number;
};
export type OnboardingStepDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingStepSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingStepOmit<ExtArgs> | null;
    include?: Prisma.OnboardingStepInclude<ExtArgs> | null;
};
