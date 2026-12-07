import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ContentChangeModel = runtime.Types.Result.DefaultSelection<Prisma.$ContentChangePayload>;
export type AggregateContentChange = {
    _count: ContentChangeCountAggregateOutputType | null;
    _min: ContentChangeMinAggregateOutputType | null;
    _max: ContentChangeMaxAggregateOutputType | null;
};
export type ContentChangeMinAggregateOutputType = {
    id: string | null;
    resource: string | null;
    operation: string | null;
    target_id: string | null;
    submitted_by: string | null;
    submitted_at: Date | null;
    target_updated_at: Date | null;
    status: string | null;
    reviewed_by: string | null;
    reviewed_at: Date | null;
    review_note: string | null;
};
export type ContentChangeMaxAggregateOutputType = {
    id: string | null;
    resource: string | null;
    operation: string | null;
    target_id: string | null;
    submitted_by: string | null;
    submitted_at: Date | null;
    target_updated_at: Date | null;
    status: string | null;
    reviewed_by: string | null;
    reviewed_at: Date | null;
    review_note: string | null;
};
export type ContentChangeCountAggregateOutputType = {
    id: number;
    resource: number;
    operation: number;
    target_id: number;
    payload: number;
    submitted_by: number;
    submitted_at: number;
    target_updated_at: number;
    status: number;
    reviewed_by: number;
    reviewed_at: number;
    review_note: number;
    _all: number;
};
export type ContentChangeMinAggregateInputType = {
    id?: true;
    resource?: true;
    operation?: true;
    target_id?: true;
    submitted_by?: true;
    submitted_at?: true;
    target_updated_at?: true;
    status?: true;
    reviewed_by?: true;
    reviewed_at?: true;
    review_note?: true;
};
export type ContentChangeMaxAggregateInputType = {
    id?: true;
    resource?: true;
    operation?: true;
    target_id?: true;
    submitted_by?: true;
    submitted_at?: true;
    target_updated_at?: true;
    status?: true;
    reviewed_by?: true;
    reviewed_at?: true;
    review_note?: true;
};
export type ContentChangeCountAggregateInputType = {
    id?: true;
    resource?: true;
    operation?: true;
    target_id?: true;
    payload?: true;
    submitted_by?: true;
    submitted_at?: true;
    target_updated_at?: true;
    status?: true;
    reviewed_by?: true;
    reviewed_at?: true;
    review_note?: true;
    _all?: true;
};
export type ContentChangeAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentChangeWhereInput;
    orderBy?: Prisma.ContentChangeOrderByWithRelationInput | Prisma.ContentChangeOrderByWithRelationInput[];
    cursor?: Prisma.ContentChangeWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ContentChangeCountAggregateInputType;
    _min?: ContentChangeMinAggregateInputType;
    _max?: ContentChangeMaxAggregateInputType;
};
export type GetContentChangeAggregateType<T extends ContentChangeAggregateArgs> = {
    [P in keyof T & keyof AggregateContentChange]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateContentChange[P]> : Prisma.GetScalarType<T[P], AggregateContentChange[P]>;
};
export type ContentChangeGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentChangeWhereInput;
    orderBy?: Prisma.ContentChangeOrderByWithAggregationInput | Prisma.ContentChangeOrderByWithAggregationInput[];
    by: Prisma.ContentChangeScalarFieldEnum[] | Prisma.ContentChangeScalarFieldEnum;
    having?: Prisma.ContentChangeScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ContentChangeCountAggregateInputType | true;
    _min?: ContentChangeMinAggregateInputType;
    _max?: ContentChangeMaxAggregateInputType;
};
export type ContentChangeGroupByOutputType = {
    id: string;
    resource: string;
    operation: string;
    target_id: string | null;
    payload: runtime.JsonValue;
    submitted_by: string;
    submitted_at: Date;
    target_updated_at: Date | null;
    status: string;
    reviewed_by: string | null;
    reviewed_at: Date | null;
    review_note: string | null;
    _count: ContentChangeCountAggregateOutputType | null;
    _min: ContentChangeMinAggregateOutputType | null;
    _max: ContentChangeMaxAggregateOutputType | null;
};
export type GetContentChangeGroupByPayload<T extends ContentChangeGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ContentChangeGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ContentChangeGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ContentChangeGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ContentChangeGroupByOutputType[P]>;
}>>;
export type ContentChangeWhereInput = {
    AND?: Prisma.ContentChangeWhereInput | Prisma.ContentChangeWhereInput[];
    OR?: Prisma.ContentChangeWhereInput[];
    NOT?: Prisma.ContentChangeWhereInput | Prisma.ContentChangeWhereInput[];
    id?: Prisma.StringFilter<"ContentChange"> | string;
    resource?: Prisma.StringFilter<"ContentChange"> | string;
    operation?: Prisma.StringFilter<"ContentChange"> | string;
    target_id?: Prisma.StringNullableFilter<"ContentChange"> | string | null;
    payload?: Prisma.JsonFilter<"ContentChange">;
    submitted_by?: Prisma.StringFilter<"ContentChange"> | string;
    submitted_at?: Prisma.DateTimeFilter<"ContentChange"> | Date | string;
    target_updated_at?: Prisma.DateTimeNullableFilter<"ContentChange"> | Date | string | null;
    status?: Prisma.StringFilter<"ContentChange"> | string;
    reviewed_by?: Prisma.StringNullableFilter<"ContentChange"> | string | null;
    reviewed_at?: Prisma.DateTimeNullableFilter<"ContentChange"> | Date | string | null;
    review_note?: Prisma.StringNullableFilter<"ContentChange"> | string | null;
    submitter?: Prisma.XOR<Prisma.AdminUserScalarRelationFilter, Prisma.AdminUserWhereInput>;
    reviewer?: Prisma.XOR<Prisma.AdminUserNullableScalarRelationFilter, Prisma.AdminUserWhereInput> | null;
};
export type ContentChangeOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    resource?: Prisma.SortOrder;
    operation?: Prisma.SortOrder;
    target_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    submitted_by?: Prisma.SortOrder;
    submitted_at?: Prisma.SortOrder;
    target_updated_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reviewed_by?: Prisma.SortOrderInput | Prisma.SortOrder;
    reviewed_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    review_note?: Prisma.SortOrderInput | Prisma.SortOrder;
    submitter?: Prisma.AdminUserOrderByWithRelationInput;
    reviewer?: Prisma.AdminUserOrderByWithRelationInput;
};
export type ContentChangeWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ContentChangeWhereInput | Prisma.ContentChangeWhereInput[];
    OR?: Prisma.ContentChangeWhereInput[];
    NOT?: Prisma.ContentChangeWhereInput | Prisma.ContentChangeWhereInput[];
    resource?: Prisma.StringFilter<"ContentChange"> | string;
    operation?: Prisma.StringFilter<"ContentChange"> | string;
    target_id?: Prisma.StringNullableFilter<"ContentChange"> | string | null;
    payload?: Prisma.JsonFilter<"ContentChange">;
    submitted_by?: Prisma.StringFilter<"ContentChange"> | string;
    submitted_at?: Prisma.DateTimeFilter<"ContentChange"> | Date | string;
    target_updated_at?: Prisma.DateTimeNullableFilter<"ContentChange"> | Date | string | null;
    status?: Prisma.StringFilter<"ContentChange"> | string;
    reviewed_by?: Prisma.StringNullableFilter<"ContentChange"> | string | null;
    reviewed_at?: Prisma.DateTimeNullableFilter<"ContentChange"> | Date | string | null;
    review_note?: Prisma.StringNullableFilter<"ContentChange"> | string | null;
    submitter?: Prisma.XOR<Prisma.AdminUserScalarRelationFilter, Prisma.AdminUserWhereInput>;
    reviewer?: Prisma.XOR<Prisma.AdminUserNullableScalarRelationFilter, Prisma.AdminUserWhereInput> | null;
}, "id">;
export type ContentChangeOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    resource?: Prisma.SortOrder;
    operation?: Prisma.SortOrder;
    target_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    submitted_by?: Prisma.SortOrder;
    submitted_at?: Prisma.SortOrder;
    target_updated_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reviewed_by?: Prisma.SortOrderInput | Prisma.SortOrder;
    reviewed_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    review_note?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ContentChangeCountOrderByAggregateInput;
    _max?: Prisma.ContentChangeMaxOrderByAggregateInput;
    _min?: Prisma.ContentChangeMinOrderByAggregateInput;
};
export type ContentChangeScalarWhereWithAggregatesInput = {
    AND?: Prisma.ContentChangeScalarWhereWithAggregatesInput | Prisma.ContentChangeScalarWhereWithAggregatesInput[];
    OR?: Prisma.ContentChangeScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ContentChangeScalarWhereWithAggregatesInput | Prisma.ContentChangeScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"ContentChange"> | string;
    resource?: Prisma.StringWithAggregatesFilter<"ContentChange"> | string;
    operation?: Prisma.StringWithAggregatesFilter<"ContentChange"> | string;
    target_id?: Prisma.StringNullableWithAggregatesFilter<"ContentChange"> | string | null;
    payload?: Prisma.JsonWithAggregatesFilter<"ContentChange">;
    submitted_by?: Prisma.StringWithAggregatesFilter<"ContentChange"> | string;
    submitted_at?: Prisma.DateTimeWithAggregatesFilter<"ContentChange"> | Date | string;
    target_updated_at?: Prisma.DateTimeNullableWithAggregatesFilter<"ContentChange"> | Date | string | null;
    status?: Prisma.StringWithAggregatesFilter<"ContentChange"> | string;
    reviewed_by?: Prisma.StringNullableWithAggregatesFilter<"ContentChange"> | string | null;
    reviewed_at?: Prisma.DateTimeNullableWithAggregatesFilter<"ContentChange"> | Date | string | null;
    review_note?: Prisma.StringNullableWithAggregatesFilter<"ContentChange"> | string | null;
};
export type ContentChangeCreateInput = {
    id?: string;
    resource: string;
    operation: string;
    target_id?: string | null;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_at?: Date | string;
    target_updated_at?: Date | string | null;
    status?: string;
    reviewed_at?: Date | string | null;
    review_note?: string | null;
    submitter: Prisma.AdminUserCreateNestedOneWithoutSubmitted_content_changesInput;
    reviewer?: Prisma.AdminUserCreateNestedOneWithoutReviewed_content_changesInput;
};
export type ContentChangeUncheckedCreateInput = {
    id?: string;
    resource: string;
    operation: string;
    target_id?: string | null;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_by: string;
    submitted_at?: Date | string;
    target_updated_at?: Date | string | null;
    status?: string;
    reviewed_by?: string | null;
    reviewed_at?: Date | string | null;
    review_note?: string | null;
};
export type ContentChangeUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    operation?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    target_updated_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    review_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    submitter?: Prisma.AdminUserUpdateOneRequiredWithoutSubmitted_content_changesNestedInput;
    reviewer?: Prisma.AdminUserUpdateOneWithoutReviewed_content_changesNestedInput;
};
export type ContentChangeUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    operation?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_by?: Prisma.StringFieldUpdateOperationsInput | string;
    submitted_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    target_updated_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewed_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    review_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ContentChangeCreateManyInput = {
    id?: string;
    resource: string;
    operation: string;
    target_id?: string | null;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_by: string;
    submitted_at?: Date | string;
    target_updated_at?: Date | string | null;
    status?: string;
    reviewed_by?: string | null;
    reviewed_at?: Date | string | null;
    review_note?: string | null;
};
export type ContentChangeUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    operation?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    target_updated_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    review_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ContentChangeUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    operation?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_by?: Prisma.StringFieldUpdateOperationsInput | string;
    submitted_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    target_updated_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewed_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    review_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ContentChangeListRelationFilter = {
    every?: Prisma.ContentChangeWhereInput;
    some?: Prisma.ContentChangeWhereInput;
    none?: Prisma.ContentChangeWhereInput;
};
export type ContentChangeOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ContentChangeCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    resource?: Prisma.SortOrder;
    operation?: Prisma.SortOrder;
    target_id?: Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    submitted_by?: Prisma.SortOrder;
    submitted_at?: Prisma.SortOrder;
    target_updated_at?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reviewed_by?: Prisma.SortOrder;
    reviewed_at?: Prisma.SortOrder;
    review_note?: Prisma.SortOrder;
};
export type ContentChangeMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    resource?: Prisma.SortOrder;
    operation?: Prisma.SortOrder;
    target_id?: Prisma.SortOrder;
    submitted_by?: Prisma.SortOrder;
    submitted_at?: Prisma.SortOrder;
    target_updated_at?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reviewed_by?: Prisma.SortOrder;
    reviewed_at?: Prisma.SortOrder;
    review_note?: Prisma.SortOrder;
};
export type ContentChangeMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    resource?: Prisma.SortOrder;
    operation?: Prisma.SortOrder;
    target_id?: Prisma.SortOrder;
    submitted_by?: Prisma.SortOrder;
    submitted_at?: Prisma.SortOrder;
    target_updated_at?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reviewed_by?: Prisma.SortOrder;
    reviewed_at?: Prisma.SortOrder;
    review_note?: Prisma.SortOrder;
};
export type ContentChangeCreateNestedManyWithoutSubmitterInput = {
    create?: Prisma.XOR<Prisma.ContentChangeCreateWithoutSubmitterInput, Prisma.ContentChangeUncheckedCreateWithoutSubmitterInput> | Prisma.ContentChangeCreateWithoutSubmitterInput[] | Prisma.ContentChangeUncheckedCreateWithoutSubmitterInput[];
    connectOrCreate?: Prisma.ContentChangeCreateOrConnectWithoutSubmitterInput | Prisma.ContentChangeCreateOrConnectWithoutSubmitterInput[];
    createMany?: Prisma.ContentChangeCreateManySubmitterInputEnvelope;
    connect?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
};
export type ContentChangeCreateNestedManyWithoutReviewerInput = {
    create?: Prisma.XOR<Prisma.ContentChangeCreateWithoutReviewerInput, Prisma.ContentChangeUncheckedCreateWithoutReviewerInput> | Prisma.ContentChangeCreateWithoutReviewerInput[] | Prisma.ContentChangeUncheckedCreateWithoutReviewerInput[];
    connectOrCreate?: Prisma.ContentChangeCreateOrConnectWithoutReviewerInput | Prisma.ContentChangeCreateOrConnectWithoutReviewerInput[];
    createMany?: Prisma.ContentChangeCreateManyReviewerInputEnvelope;
    connect?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
};
export type ContentChangeUncheckedCreateNestedManyWithoutSubmitterInput = {
    create?: Prisma.XOR<Prisma.ContentChangeCreateWithoutSubmitterInput, Prisma.ContentChangeUncheckedCreateWithoutSubmitterInput> | Prisma.ContentChangeCreateWithoutSubmitterInput[] | Prisma.ContentChangeUncheckedCreateWithoutSubmitterInput[];
    connectOrCreate?: Prisma.ContentChangeCreateOrConnectWithoutSubmitterInput | Prisma.ContentChangeCreateOrConnectWithoutSubmitterInput[];
    createMany?: Prisma.ContentChangeCreateManySubmitterInputEnvelope;
    connect?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
};
export type ContentChangeUncheckedCreateNestedManyWithoutReviewerInput = {
    create?: Prisma.XOR<Prisma.ContentChangeCreateWithoutReviewerInput, Prisma.ContentChangeUncheckedCreateWithoutReviewerInput> | Prisma.ContentChangeCreateWithoutReviewerInput[] | Prisma.ContentChangeUncheckedCreateWithoutReviewerInput[];
    connectOrCreate?: Prisma.ContentChangeCreateOrConnectWithoutReviewerInput | Prisma.ContentChangeCreateOrConnectWithoutReviewerInput[];
    createMany?: Prisma.ContentChangeCreateManyReviewerInputEnvelope;
    connect?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
};
export type ContentChangeUpdateManyWithoutSubmitterNestedInput = {
    create?: Prisma.XOR<Prisma.ContentChangeCreateWithoutSubmitterInput, Prisma.ContentChangeUncheckedCreateWithoutSubmitterInput> | Prisma.ContentChangeCreateWithoutSubmitterInput[] | Prisma.ContentChangeUncheckedCreateWithoutSubmitterInput[];
    connectOrCreate?: Prisma.ContentChangeCreateOrConnectWithoutSubmitterInput | Prisma.ContentChangeCreateOrConnectWithoutSubmitterInput[];
    upsert?: Prisma.ContentChangeUpsertWithWhereUniqueWithoutSubmitterInput | Prisma.ContentChangeUpsertWithWhereUniqueWithoutSubmitterInput[];
    createMany?: Prisma.ContentChangeCreateManySubmitterInputEnvelope;
    set?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    disconnect?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    delete?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    connect?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    update?: Prisma.ContentChangeUpdateWithWhereUniqueWithoutSubmitterInput | Prisma.ContentChangeUpdateWithWhereUniqueWithoutSubmitterInput[];
    updateMany?: Prisma.ContentChangeUpdateManyWithWhereWithoutSubmitterInput | Prisma.ContentChangeUpdateManyWithWhereWithoutSubmitterInput[];
    deleteMany?: Prisma.ContentChangeScalarWhereInput | Prisma.ContentChangeScalarWhereInput[];
};
export type ContentChangeUpdateManyWithoutReviewerNestedInput = {
    create?: Prisma.XOR<Prisma.ContentChangeCreateWithoutReviewerInput, Prisma.ContentChangeUncheckedCreateWithoutReviewerInput> | Prisma.ContentChangeCreateWithoutReviewerInput[] | Prisma.ContentChangeUncheckedCreateWithoutReviewerInput[];
    connectOrCreate?: Prisma.ContentChangeCreateOrConnectWithoutReviewerInput | Prisma.ContentChangeCreateOrConnectWithoutReviewerInput[];
    upsert?: Prisma.ContentChangeUpsertWithWhereUniqueWithoutReviewerInput | Prisma.ContentChangeUpsertWithWhereUniqueWithoutReviewerInput[];
    createMany?: Prisma.ContentChangeCreateManyReviewerInputEnvelope;
    set?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    disconnect?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    delete?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    connect?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    update?: Prisma.ContentChangeUpdateWithWhereUniqueWithoutReviewerInput | Prisma.ContentChangeUpdateWithWhereUniqueWithoutReviewerInput[];
    updateMany?: Prisma.ContentChangeUpdateManyWithWhereWithoutReviewerInput | Prisma.ContentChangeUpdateManyWithWhereWithoutReviewerInput[];
    deleteMany?: Prisma.ContentChangeScalarWhereInput | Prisma.ContentChangeScalarWhereInput[];
};
export type ContentChangeUncheckedUpdateManyWithoutSubmitterNestedInput = {
    create?: Prisma.XOR<Prisma.ContentChangeCreateWithoutSubmitterInput, Prisma.ContentChangeUncheckedCreateWithoutSubmitterInput> | Prisma.ContentChangeCreateWithoutSubmitterInput[] | Prisma.ContentChangeUncheckedCreateWithoutSubmitterInput[];
    connectOrCreate?: Prisma.ContentChangeCreateOrConnectWithoutSubmitterInput | Prisma.ContentChangeCreateOrConnectWithoutSubmitterInput[];
    upsert?: Prisma.ContentChangeUpsertWithWhereUniqueWithoutSubmitterInput | Prisma.ContentChangeUpsertWithWhereUniqueWithoutSubmitterInput[];
    createMany?: Prisma.ContentChangeCreateManySubmitterInputEnvelope;
    set?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    disconnect?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    delete?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    connect?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    update?: Prisma.ContentChangeUpdateWithWhereUniqueWithoutSubmitterInput | Prisma.ContentChangeUpdateWithWhereUniqueWithoutSubmitterInput[];
    updateMany?: Prisma.ContentChangeUpdateManyWithWhereWithoutSubmitterInput | Prisma.ContentChangeUpdateManyWithWhereWithoutSubmitterInput[];
    deleteMany?: Prisma.ContentChangeScalarWhereInput | Prisma.ContentChangeScalarWhereInput[];
};
export type ContentChangeUncheckedUpdateManyWithoutReviewerNestedInput = {
    create?: Prisma.XOR<Prisma.ContentChangeCreateWithoutReviewerInput, Prisma.ContentChangeUncheckedCreateWithoutReviewerInput> | Prisma.ContentChangeCreateWithoutReviewerInput[] | Prisma.ContentChangeUncheckedCreateWithoutReviewerInput[];
    connectOrCreate?: Prisma.ContentChangeCreateOrConnectWithoutReviewerInput | Prisma.ContentChangeCreateOrConnectWithoutReviewerInput[];
    upsert?: Prisma.ContentChangeUpsertWithWhereUniqueWithoutReviewerInput | Prisma.ContentChangeUpsertWithWhereUniqueWithoutReviewerInput[];
    createMany?: Prisma.ContentChangeCreateManyReviewerInputEnvelope;
    set?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    disconnect?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    delete?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    connect?: Prisma.ContentChangeWhereUniqueInput | Prisma.ContentChangeWhereUniqueInput[];
    update?: Prisma.ContentChangeUpdateWithWhereUniqueWithoutReviewerInput | Prisma.ContentChangeUpdateWithWhereUniqueWithoutReviewerInput[];
    updateMany?: Prisma.ContentChangeUpdateManyWithWhereWithoutReviewerInput | Prisma.ContentChangeUpdateManyWithWhereWithoutReviewerInput[];
    deleteMany?: Prisma.ContentChangeScalarWhereInput | Prisma.ContentChangeScalarWhereInput[];
};
export type ContentChangeCreateWithoutSubmitterInput = {
    id?: string;
    resource: string;
    operation: string;
    target_id?: string | null;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_at?: Date | string;
    target_updated_at?: Date | string | null;
    status?: string;
    reviewed_at?: Date | string | null;
    review_note?: string | null;
    reviewer?: Prisma.AdminUserCreateNestedOneWithoutReviewed_content_changesInput;
};
export type ContentChangeUncheckedCreateWithoutSubmitterInput = {
    id?: string;
    resource: string;
    operation: string;
    target_id?: string | null;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_at?: Date | string;
    target_updated_at?: Date | string | null;
    status?: string;
    reviewed_by?: string | null;
    reviewed_at?: Date | string | null;
    review_note?: string | null;
};
export type ContentChangeCreateOrConnectWithoutSubmitterInput = {
    where: Prisma.ContentChangeWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentChangeCreateWithoutSubmitterInput, Prisma.ContentChangeUncheckedCreateWithoutSubmitterInput>;
};
export type ContentChangeCreateManySubmitterInputEnvelope = {
    data: Prisma.ContentChangeCreateManySubmitterInput | Prisma.ContentChangeCreateManySubmitterInput[];
    skipDuplicates?: boolean;
};
export type ContentChangeCreateWithoutReviewerInput = {
    id?: string;
    resource: string;
    operation: string;
    target_id?: string | null;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_at?: Date | string;
    target_updated_at?: Date | string | null;
    status?: string;
    reviewed_at?: Date | string | null;
    review_note?: string | null;
    submitter: Prisma.AdminUserCreateNestedOneWithoutSubmitted_content_changesInput;
};
export type ContentChangeUncheckedCreateWithoutReviewerInput = {
    id?: string;
    resource: string;
    operation: string;
    target_id?: string | null;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_by: string;
    submitted_at?: Date | string;
    target_updated_at?: Date | string | null;
    status?: string;
    reviewed_at?: Date | string | null;
    review_note?: string | null;
};
export type ContentChangeCreateOrConnectWithoutReviewerInput = {
    where: Prisma.ContentChangeWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentChangeCreateWithoutReviewerInput, Prisma.ContentChangeUncheckedCreateWithoutReviewerInput>;
};
export type ContentChangeCreateManyReviewerInputEnvelope = {
    data: Prisma.ContentChangeCreateManyReviewerInput | Prisma.ContentChangeCreateManyReviewerInput[];
    skipDuplicates?: boolean;
};
export type ContentChangeUpsertWithWhereUniqueWithoutSubmitterInput = {
    where: Prisma.ContentChangeWhereUniqueInput;
    update: Prisma.XOR<Prisma.ContentChangeUpdateWithoutSubmitterInput, Prisma.ContentChangeUncheckedUpdateWithoutSubmitterInput>;
    create: Prisma.XOR<Prisma.ContentChangeCreateWithoutSubmitterInput, Prisma.ContentChangeUncheckedCreateWithoutSubmitterInput>;
};
export type ContentChangeUpdateWithWhereUniqueWithoutSubmitterInput = {
    where: Prisma.ContentChangeWhereUniqueInput;
    data: Prisma.XOR<Prisma.ContentChangeUpdateWithoutSubmitterInput, Prisma.ContentChangeUncheckedUpdateWithoutSubmitterInput>;
};
export type ContentChangeUpdateManyWithWhereWithoutSubmitterInput = {
    where: Prisma.ContentChangeScalarWhereInput;
    data: Prisma.XOR<Prisma.ContentChangeUpdateManyMutationInput, Prisma.ContentChangeUncheckedUpdateManyWithoutSubmitterInput>;
};
export type ContentChangeScalarWhereInput = {
    AND?: Prisma.ContentChangeScalarWhereInput | Prisma.ContentChangeScalarWhereInput[];
    OR?: Prisma.ContentChangeScalarWhereInput[];
    NOT?: Prisma.ContentChangeScalarWhereInput | Prisma.ContentChangeScalarWhereInput[];
    id?: Prisma.StringFilter<"ContentChange"> | string;
    resource?: Prisma.StringFilter<"ContentChange"> | string;
    operation?: Prisma.StringFilter<"ContentChange"> | string;
    target_id?: Prisma.StringNullableFilter<"ContentChange"> | string | null;
    payload?: Prisma.JsonFilter<"ContentChange">;
    submitted_by?: Prisma.StringFilter<"ContentChange"> | string;
    submitted_at?: Prisma.DateTimeFilter<"ContentChange"> | Date | string;
    target_updated_at?: Prisma.DateTimeNullableFilter<"ContentChange"> | Date | string | null;
    status?: Prisma.StringFilter<"ContentChange"> | string;
    reviewed_by?: Prisma.StringNullableFilter<"ContentChange"> | string | null;
    reviewed_at?: Prisma.DateTimeNullableFilter<"ContentChange"> | Date | string | null;
    review_note?: Prisma.StringNullableFilter<"ContentChange"> | string | null;
};
export type ContentChangeUpsertWithWhereUniqueWithoutReviewerInput = {
    where: Prisma.ContentChangeWhereUniqueInput;
    update: Prisma.XOR<Prisma.ContentChangeUpdateWithoutReviewerInput, Prisma.ContentChangeUncheckedUpdateWithoutReviewerInput>;
    create: Prisma.XOR<Prisma.ContentChangeCreateWithoutReviewerInput, Prisma.ContentChangeUncheckedCreateWithoutReviewerInput>;
};
export type ContentChangeUpdateWithWhereUniqueWithoutReviewerInput = {
    where: Prisma.ContentChangeWhereUniqueInput;
    data: Prisma.XOR<Prisma.ContentChangeUpdateWithoutReviewerInput, Prisma.ContentChangeUncheckedUpdateWithoutReviewerInput>;
};
export type ContentChangeUpdateManyWithWhereWithoutReviewerInput = {
    where: Prisma.ContentChangeScalarWhereInput;
    data: Prisma.XOR<Prisma.ContentChangeUpdateManyMutationInput, Prisma.ContentChangeUncheckedUpdateManyWithoutReviewerInput>;
};
export type ContentChangeCreateManySubmitterInput = {
    id?: string;
    resource: string;
    operation: string;
    target_id?: string | null;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_at?: Date | string;
    target_updated_at?: Date | string | null;
    status?: string;
    reviewed_by?: string | null;
    reviewed_at?: Date | string | null;
    review_note?: string | null;
};
export type ContentChangeCreateManyReviewerInput = {
    id?: string;
    resource: string;
    operation: string;
    target_id?: string | null;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_by: string;
    submitted_at?: Date | string;
    target_updated_at?: Date | string | null;
    status?: string;
    reviewed_at?: Date | string | null;
    review_note?: string | null;
};
export type ContentChangeUpdateWithoutSubmitterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    operation?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    target_updated_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    review_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewer?: Prisma.AdminUserUpdateOneWithoutReviewed_content_changesNestedInput;
};
export type ContentChangeUncheckedUpdateWithoutSubmitterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    operation?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    target_updated_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewed_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    review_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ContentChangeUncheckedUpdateManyWithoutSubmitterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    operation?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    target_updated_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewed_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    review_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ContentChangeUpdateWithoutReviewerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    operation?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    target_updated_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    review_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    submitter?: Prisma.AdminUserUpdateOneRequiredWithoutSubmitted_content_changesNestedInput;
};
export type ContentChangeUncheckedUpdateWithoutReviewerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    operation?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_by?: Prisma.StringFieldUpdateOperationsInput | string;
    submitted_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    target_updated_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    review_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ContentChangeUncheckedUpdateManyWithoutReviewerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    operation?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    submitted_by?: Prisma.StringFieldUpdateOperationsInput | string;
    submitted_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    target_updated_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    review_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ContentChangeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    resource?: boolean;
    operation?: boolean;
    target_id?: boolean;
    payload?: boolean;
    submitted_by?: boolean;
    submitted_at?: boolean;
    target_updated_at?: boolean;
    status?: boolean;
    reviewed_by?: boolean;
    reviewed_at?: boolean;
    review_note?: boolean;
    submitter?: boolean | Prisma.AdminUserDefaultArgs<ExtArgs>;
    reviewer?: boolean | Prisma.ContentChange$reviewerArgs<ExtArgs>;
}, ExtArgs["result"]["contentChange"]>;
export type ContentChangeSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    resource?: boolean;
    operation?: boolean;
    target_id?: boolean;
    payload?: boolean;
    submitted_by?: boolean;
    submitted_at?: boolean;
    target_updated_at?: boolean;
    status?: boolean;
    reviewed_by?: boolean;
    reviewed_at?: boolean;
    review_note?: boolean;
    submitter?: boolean | Prisma.AdminUserDefaultArgs<ExtArgs>;
    reviewer?: boolean | Prisma.ContentChange$reviewerArgs<ExtArgs>;
}, ExtArgs["result"]["contentChange"]>;
export type ContentChangeSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    resource?: boolean;
    operation?: boolean;
    target_id?: boolean;
    payload?: boolean;
    submitted_by?: boolean;
    submitted_at?: boolean;
    target_updated_at?: boolean;
    status?: boolean;
    reviewed_by?: boolean;
    reviewed_at?: boolean;
    review_note?: boolean;
    submitter?: boolean | Prisma.AdminUserDefaultArgs<ExtArgs>;
    reviewer?: boolean | Prisma.ContentChange$reviewerArgs<ExtArgs>;
}, ExtArgs["result"]["contentChange"]>;
export type ContentChangeSelectScalar = {
    id?: boolean;
    resource?: boolean;
    operation?: boolean;
    target_id?: boolean;
    payload?: boolean;
    submitted_by?: boolean;
    submitted_at?: boolean;
    target_updated_at?: boolean;
    status?: boolean;
    reviewed_by?: boolean;
    reviewed_at?: boolean;
    review_note?: boolean;
};
export type ContentChangeOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "resource" | "operation" | "target_id" | "payload" | "submitted_by" | "submitted_at" | "target_updated_at" | "status" | "reviewed_by" | "reviewed_at" | "review_note", ExtArgs["result"]["contentChange"]>;
export type ContentChangeInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    submitter?: boolean | Prisma.AdminUserDefaultArgs<ExtArgs>;
    reviewer?: boolean | Prisma.ContentChange$reviewerArgs<ExtArgs>;
};
export type ContentChangeIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    submitter?: boolean | Prisma.AdminUserDefaultArgs<ExtArgs>;
    reviewer?: boolean | Prisma.ContentChange$reviewerArgs<ExtArgs>;
};
export type ContentChangeIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    submitter?: boolean | Prisma.AdminUserDefaultArgs<ExtArgs>;
    reviewer?: boolean | Prisma.ContentChange$reviewerArgs<ExtArgs>;
};
export type $ContentChangePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ContentChange";
    objects: {
        submitter: Prisma.$AdminUserPayload<ExtArgs>;
        reviewer: Prisma.$AdminUserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        resource: string;
        operation: string;
        target_id: string | null;
        payload: runtime.JsonValue;
        submitted_by: string;
        submitted_at: Date;
        target_updated_at: Date | null;
        status: string;
        reviewed_by: string | null;
        reviewed_at: Date | null;
        review_note: string | null;
    }, ExtArgs["result"]["contentChange"]>;
    composites: {};
};
export type ContentChangeGetPayload<S extends boolean | null | undefined | ContentChangeDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ContentChangePayload, S>;
export type ContentChangeCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ContentChangeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ContentChangeCountAggregateInputType | true;
};
export interface ContentChangeDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ContentChange'];
        meta: {
            name: 'ContentChange';
        };
    };
    findUnique<T extends ContentChangeFindUniqueArgs>(args: Prisma.SelectSubset<T, ContentChangeFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ContentChangeClient<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ContentChangeFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ContentChangeFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ContentChangeClient<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ContentChangeFindFirstArgs>(args?: Prisma.SelectSubset<T, ContentChangeFindFirstArgs<ExtArgs>>): Prisma.Prisma__ContentChangeClient<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ContentChangeFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ContentChangeFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ContentChangeClient<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ContentChangeFindManyArgs>(args?: Prisma.SelectSubset<T, ContentChangeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ContentChangeCreateArgs>(args: Prisma.SelectSubset<T, ContentChangeCreateArgs<ExtArgs>>): Prisma.Prisma__ContentChangeClient<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ContentChangeCreateManyArgs>(args?: Prisma.SelectSubset<T, ContentChangeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ContentChangeCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ContentChangeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ContentChangeDeleteArgs>(args: Prisma.SelectSubset<T, ContentChangeDeleteArgs<ExtArgs>>): Prisma.Prisma__ContentChangeClient<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ContentChangeUpdateArgs>(args: Prisma.SelectSubset<T, ContentChangeUpdateArgs<ExtArgs>>): Prisma.Prisma__ContentChangeClient<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ContentChangeDeleteManyArgs>(args?: Prisma.SelectSubset<T, ContentChangeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ContentChangeUpdateManyArgs>(args: Prisma.SelectSubset<T, ContentChangeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ContentChangeUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ContentChangeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ContentChangeUpsertArgs>(args: Prisma.SelectSubset<T, ContentChangeUpsertArgs<ExtArgs>>): Prisma.Prisma__ContentChangeClient<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ContentChangeCountArgs>(args?: Prisma.Subset<T, ContentChangeCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ContentChangeCountAggregateOutputType> : number>;
    aggregate<T extends ContentChangeAggregateArgs>(args: Prisma.Subset<T, ContentChangeAggregateArgs>): Prisma.PrismaPromise<GetContentChangeAggregateType<T>>;
    groupBy<T extends ContentChangeGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ContentChangeGroupByArgs['orderBy'];
    } : {
        orderBy?: ContentChangeGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ContentChangeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContentChangeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ContentChangeFieldRefs;
}
export interface Prisma__ContentChangeClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    submitter<T extends Prisma.AdminUserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AdminUserDefaultArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    reviewer<T extends Prisma.ContentChange$reviewerArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ContentChange$reviewerArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ContentChangeFieldRefs {
    readonly id: Prisma.FieldRef<"ContentChange", 'String'>;
    readonly resource: Prisma.FieldRef<"ContentChange", 'String'>;
    readonly operation: Prisma.FieldRef<"ContentChange", 'String'>;
    readonly target_id: Prisma.FieldRef<"ContentChange", 'String'>;
    readonly payload: Prisma.FieldRef<"ContentChange", 'Json'>;
    readonly submitted_by: Prisma.FieldRef<"ContentChange", 'String'>;
    readonly submitted_at: Prisma.FieldRef<"ContentChange", 'DateTime'>;
    readonly target_updated_at: Prisma.FieldRef<"ContentChange", 'DateTime'>;
    readonly status: Prisma.FieldRef<"ContentChange", 'String'>;
    readonly reviewed_by: Prisma.FieldRef<"ContentChange", 'String'>;
    readonly reviewed_at: Prisma.FieldRef<"ContentChange", 'DateTime'>;
    readonly review_note: Prisma.FieldRef<"ContentChange", 'String'>;
}
export type ContentChangeFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ContentChangeSelect<ExtArgs> | null;
    omit?: Prisma.ContentChangeOmit<ExtArgs> | null;
    include?: Prisma.ContentChangeInclude<ExtArgs> | null;
    where: Prisma.ContentChangeWhereUniqueInput;
};
export type ContentChangeFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ContentChangeSelect<ExtArgs> | null;
    omit?: Prisma.ContentChangeOmit<ExtArgs> | null;
    include?: Prisma.ContentChangeInclude<ExtArgs> | null;
    where: Prisma.ContentChangeWhereUniqueInput;
};
export type ContentChangeFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ContentChangeSelect<ExtArgs> | null;
    omit?: Prisma.ContentChangeOmit<ExtArgs> | null;
    include?: Prisma.ContentChangeInclude<ExtArgs> | null;
    where?: Prisma.ContentChangeWhereInput;
    orderBy?: Prisma.ContentChangeOrderByWithRelationInput | Prisma.ContentChangeOrderByWithRelationInput[];
    cursor?: Prisma.ContentChangeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ContentChangeScalarFieldEnum | Prisma.ContentChangeScalarFieldEnum[];
};
export type ContentChangeFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ContentChangeSelect<ExtArgs> | null;
    omit?: Prisma.ContentChangeOmit<ExtArgs> | null;
    include?: Prisma.ContentChangeInclude<ExtArgs> | null;
    where?: Prisma.ContentChangeWhereInput;
    orderBy?: Prisma.ContentChangeOrderByWithRelationInput | Prisma.ContentChangeOrderByWithRelationInput[];
    cursor?: Prisma.ContentChangeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ContentChangeScalarFieldEnum | Prisma.ContentChangeScalarFieldEnum[];
};
export type ContentChangeFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ContentChangeSelect<ExtArgs> | null;
    omit?: Prisma.ContentChangeOmit<ExtArgs> | null;
    include?: Prisma.ContentChangeInclude<ExtArgs> | null;
    where?: Prisma.ContentChangeWhereInput;
    orderBy?: Prisma.ContentChangeOrderByWithRelationInput | Prisma.ContentChangeOrderByWithRelationInput[];
    cursor?: Prisma.ContentChangeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ContentChangeScalarFieldEnum | Prisma.ContentChangeScalarFieldEnum[];
};
export type ContentChangeCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ContentChangeSelect<ExtArgs> | null;
    omit?: Prisma.ContentChangeOmit<ExtArgs> | null;
    include?: Prisma.ContentChangeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ContentChangeCreateInput, Prisma.ContentChangeUncheckedCreateInput>;
};
export type ContentChangeCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ContentChangeCreateManyInput | Prisma.ContentChangeCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ContentChangeCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ContentChangeSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ContentChangeOmit<ExtArgs> | null;
    data: Prisma.ContentChangeCreateManyInput | Prisma.ContentChangeCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ContentChangeIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ContentChangeUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ContentChangeSelect<ExtArgs> | null;
    omit?: Prisma.ContentChangeOmit<ExtArgs> | null;
    include?: Prisma.ContentChangeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ContentChangeUpdateInput, Prisma.ContentChangeUncheckedUpdateInput>;
    where: Prisma.ContentChangeWhereUniqueInput;
};
export type ContentChangeUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ContentChangeUpdateManyMutationInput, Prisma.ContentChangeUncheckedUpdateManyInput>;
    where?: Prisma.ContentChangeWhereInput;
    limit?: number;
};
export type ContentChangeUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ContentChangeSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ContentChangeOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ContentChangeUpdateManyMutationInput, Prisma.ContentChangeUncheckedUpdateManyInput>;
    where?: Prisma.ContentChangeWhereInput;
    limit?: number;
    include?: Prisma.ContentChangeIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ContentChangeUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ContentChangeSelect<ExtArgs> | null;
    omit?: Prisma.ContentChangeOmit<ExtArgs> | null;
    include?: Prisma.ContentChangeInclude<ExtArgs> | null;
    where: Prisma.ContentChangeWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentChangeCreateInput, Prisma.ContentChangeUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ContentChangeUpdateInput, Prisma.ContentChangeUncheckedUpdateInput>;
};
export type ContentChangeDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ContentChangeSelect<ExtArgs> | null;
    omit?: Prisma.ContentChangeOmit<ExtArgs> | null;
    include?: Prisma.ContentChangeInclude<ExtArgs> | null;
    where: Prisma.ContentChangeWhereUniqueInput;
};
export type ContentChangeDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentChangeWhereInput;
    limit?: number;
};
export type ContentChange$reviewerArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where?: Prisma.AdminUserWhereInput;
};
export type ContentChangeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ContentChangeSelect<ExtArgs> | null;
    omit?: Prisma.ContentChangeOmit<ExtArgs> | null;
    include?: Prisma.ContentChangeInclude<ExtArgs> | null;
};
