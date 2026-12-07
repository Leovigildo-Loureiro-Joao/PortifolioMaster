import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AdminUserModel = runtime.Types.Result.DefaultSelection<Prisma.$AdminUserPayload>;
export type AggregateAdminUser = {
    _count: AdminUserCountAggregateOutputType | null;
    _min: AdminUserMinAggregateOutputType | null;
    _max: AdminUserMaxAggregateOutputType | null;
};
export type AdminUserMinAggregateOutputType = {
    id: string | null;
    email: string | null;
    name: string | null;
    role: string | null;
    password: string | null;
    google_id: string | null;
    created_at: Date | null;
    updated_at: Date | null;
    active: boolean | null;
};
export type AdminUserMaxAggregateOutputType = {
    id: string | null;
    email: string | null;
    name: string | null;
    role: string | null;
    password: string | null;
    google_id: string | null;
    created_at: Date | null;
    updated_at: Date | null;
    active: boolean | null;
};
export type AdminUserCountAggregateOutputType = {
    id: number;
    email: number;
    name: number;
    role: number;
    password: number;
    google_id: number;
    created_at: number;
    updated_at: number;
    active: number;
    _all: number;
};
export type AdminUserMinAggregateInputType = {
    id?: true;
    email?: true;
    name?: true;
    role?: true;
    password?: true;
    google_id?: true;
    created_at?: true;
    updated_at?: true;
    active?: true;
};
export type AdminUserMaxAggregateInputType = {
    id?: true;
    email?: true;
    name?: true;
    role?: true;
    password?: true;
    google_id?: true;
    created_at?: true;
    updated_at?: true;
    active?: true;
};
export type AdminUserCountAggregateInputType = {
    id?: true;
    email?: true;
    name?: true;
    role?: true;
    password?: true;
    google_id?: true;
    created_at?: true;
    updated_at?: true;
    active?: true;
    _all?: true;
};
export type AdminUserAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdminUserWhereInput;
    orderBy?: Prisma.AdminUserOrderByWithRelationInput | Prisma.AdminUserOrderByWithRelationInput[];
    cursor?: Prisma.AdminUserWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AdminUserCountAggregateInputType;
    _min?: AdminUserMinAggregateInputType;
    _max?: AdminUserMaxAggregateInputType;
};
export type GetAdminUserAggregateType<T extends AdminUserAggregateArgs> = {
    [P in keyof T & keyof AggregateAdminUser]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAdminUser[P]> : Prisma.GetScalarType<T[P], AggregateAdminUser[P]>;
};
export type AdminUserGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdminUserWhereInput;
    orderBy?: Prisma.AdminUserOrderByWithAggregationInput | Prisma.AdminUserOrderByWithAggregationInput[];
    by: Prisma.AdminUserScalarFieldEnum[] | Prisma.AdminUserScalarFieldEnum;
    having?: Prisma.AdminUserScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AdminUserCountAggregateInputType | true;
    _min?: AdminUserMinAggregateInputType;
    _max?: AdminUserMaxAggregateInputType;
};
export type AdminUserGroupByOutputType = {
    id: string;
    email: string;
    name: string | null;
    role: string;
    password: string | null;
    google_id: string | null;
    created_at: Date;
    updated_at: Date;
    active: boolean;
    _count: AdminUserCountAggregateOutputType | null;
    _min: AdminUserMinAggregateOutputType | null;
    _max: AdminUserMaxAggregateOutputType | null;
};
export type GetAdminUserGroupByPayload<T extends AdminUserGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AdminUserGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AdminUserGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AdminUserGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AdminUserGroupByOutputType[P]>;
}>>;
export type AdminUserWhereInput = {
    AND?: Prisma.AdminUserWhereInput | Prisma.AdminUserWhereInput[];
    OR?: Prisma.AdminUserWhereInput[];
    NOT?: Prisma.AdminUserWhereInput | Prisma.AdminUserWhereInput[];
    id?: Prisma.StringFilter<"AdminUser"> | string;
    email?: Prisma.StringFilter<"AdminUser"> | string;
    name?: Prisma.StringNullableFilter<"AdminUser"> | string | null;
    role?: Prisma.StringFilter<"AdminUser"> | string;
    password?: Prisma.StringNullableFilter<"AdminUser"> | string | null;
    google_id?: Prisma.StringNullableFilter<"AdminUser"> | string | null;
    created_at?: Prisma.DateTimeFilter<"AdminUser"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"AdminUser"> | Date | string;
    active?: Prisma.BoolFilter<"AdminUser"> | boolean;
    saced_token?: Prisma.SavedTokenListRelationFilter;
    progress?: Prisma.OnboardingProgressListRelationFilter;
    submitted_content_changes?: Prisma.ContentChangeListRelationFilter;
    reviewed_content_changes?: Prisma.ContentChangeListRelationFilter;
};
export type AdminUserOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    name?: Prisma.SortOrderInput | Prisma.SortOrder;
    role?: Prisma.SortOrder;
    password?: Prisma.SortOrderInput | Prisma.SortOrder;
    google_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    active?: Prisma.SortOrder;
    saced_token?: Prisma.SavedTokenOrderByRelationAggregateInput;
    progress?: Prisma.OnboardingProgressOrderByRelationAggregateInput;
    submitted_content_changes?: Prisma.ContentChangeOrderByRelationAggregateInput;
    reviewed_content_changes?: Prisma.ContentChangeOrderByRelationAggregateInput;
};
export type AdminUserWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    email?: string;
    google_id?: string;
    AND?: Prisma.AdminUserWhereInput | Prisma.AdminUserWhereInput[];
    OR?: Prisma.AdminUserWhereInput[];
    NOT?: Prisma.AdminUserWhereInput | Prisma.AdminUserWhereInput[];
    name?: Prisma.StringNullableFilter<"AdminUser"> | string | null;
    role?: Prisma.StringFilter<"AdminUser"> | string;
    password?: Prisma.StringNullableFilter<"AdminUser"> | string | null;
    created_at?: Prisma.DateTimeFilter<"AdminUser"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"AdminUser"> | Date | string;
    active?: Prisma.BoolFilter<"AdminUser"> | boolean;
    saced_token?: Prisma.SavedTokenListRelationFilter;
    progress?: Prisma.OnboardingProgressListRelationFilter;
    submitted_content_changes?: Prisma.ContentChangeListRelationFilter;
    reviewed_content_changes?: Prisma.ContentChangeListRelationFilter;
}, "id" | "email" | "google_id">;
export type AdminUserOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    name?: Prisma.SortOrderInput | Prisma.SortOrder;
    role?: Prisma.SortOrder;
    password?: Prisma.SortOrderInput | Prisma.SortOrder;
    google_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    active?: Prisma.SortOrder;
    _count?: Prisma.AdminUserCountOrderByAggregateInput;
    _max?: Prisma.AdminUserMaxOrderByAggregateInput;
    _min?: Prisma.AdminUserMinOrderByAggregateInput;
};
export type AdminUserScalarWhereWithAggregatesInput = {
    AND?: Prisma.AdminUserScalarWhereWithAggregatesInput | Prisma.AdminUserScalarWhereWithAggregatesInput[];
    OR?: Prisma.AdminUserScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AdminUserScalarWhereWithAggregatesInput | Prisma.AdminUserScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"AdminUser"> | string;
    email?: Prisma.StringWithAggregatesFilter<"AdminUser"> | string;
    name?: Prisma.StringNullableWithAggregatesFilter<"AdminUser"> | string | null;
    role?: Prisma.StringWithAggregatesFilter<"AdminUser"> | string;
    password?: Prisma.StringNullableWithAggregatesFilter<"AdminUser"> | string | null;
    google_id?: Prisma.StringNullableWithAggregatesFilter<"AdminUser"> | string | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"AdminUser"> | Date | string;
    updated_at?: Prisma.DateTimeWithAggregatesFilter<"AdminUser"> | Date | string;
    active?: Prisma.BoolWithAggregatesFilter<"AdminUser"> | boolean;
};
export type AdminUserCreateInput = {
    id?: string;
    email: string;
    name?: string | null;
    role: string;
    password?: string | null;
    google_id?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
    active?: boolean;
    saced_token?: Prisma.SavedTokenCreateNestedManyWithoutUserInput;
    progress?: Prisma.OnboardingProgressCreateNestedManyWithoutUserInput;
    submitted_content_changes?: Prisma.ContentChangeCreateNestedManyWithoutSubmitterInput;
    reviewed_content_changes?: Prisma.ContentChangeCreateNestedManyWithoutReviewerInput;
};
export type AdminUserUncheckedCreateInput = {
    id?: string;
    email: string;
    name?: string | null;
    role: string;
    password?: string | null;
    google_id?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
    active?: boolean;
    saced_token?: Prisma.SavedTokenUncheckedCreateNestedManyWithoutUserInput;
    progress?: Prisma.OnboardingProgressUncheckedCreateNestedManyWithoutUserInput;
    submitted_content_changes?: Prisma.ContentChangeUncheckedCreateNestedManyWithoutSubmitterInput;
    reviewed_content_changes?: Prisma.ContentChangeUncheckedCreateNestedManyWithoutReviewerInput;
};
export type AdminUserUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    google_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    saced_token?: Prisma.SavedTokenUpdateManyWithoutUserNestedInput;
    progress?: Prisma.OnboardingProgressUpdateManyWithoutUserNestedInput;
    submitted_content_changes?: Prisma.ContentChangeUpdateManyWithoutSubmitterNestedInput;
    reviewed_content_changes?: Prisma.ContentChangeUpdateManyWithoutReviewerNestedInput;
};
export type AdminUserUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    google_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    saced_token?: Prisma.SavedTokenUncheckedUpdateManyWithoutUserNestedInput;
    progress?: Prisma.OnboardingProgressUncheckedUpdateManyWithoutUserNestedInput;
    submitted_content_changes?: Prisma.ContentChangeUncheckedUpdateManyWithoutSubmitterNestedInput;
    reviewed_content_changes?: Prisma.ContentChangeUncheckedUpdateManyWithoutReviewerNestedInput;
};
export type AdminUserCreateManyInput = {
    id?: string;
    email: string;
    name?: string | null;
    role: string;
    password?: string | null;
    google_id?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
    active?: boolean;
};
export type AdminUserUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    google_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type AdminUserUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    google_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type AdminUserCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    google_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    active?: Prisma.SortOrder;
};
export type AdminUserMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    google_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    active?: Prisma.SortOrder;
};
export type AdminUserMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    google_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    active?: Prisma.SortOrder;
};
export type AdminUserScalarRelationFilter = {
    is?: Prisma.AdminUserWhereInput;
    isNot?: Prisma.AdminUserWhereInput;
};
export type AdminUserNullableScalarRelationFilter = {
    is?: Prisma.AdminUserWhereInput | null;
    isNot?: Prisma.AdminUserWhereInput | null;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type AdminUserCreateNestedOneWithoutSubmitted_content_changesInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutSubmitted_content_changesInput, Prisma.AdminUserUncheckedCreateWithoutSubmitted_content_changesInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutSubmitted_content_changesInput;
    connect?: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserCreateNestedOneWithoutReviewed_content_changesInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutReviewed_content_changesInput, Prisma.AdminUserUncheckedCreateWithoutReviewed_content_changesInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutReviewed_content_changesInput;
    connect?: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserUpdateOneRequiredWithoutSubmitted_content_changesNestedInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutSubmitted_content_changesInput, Prisma.AdminUserUncheckedCreateWithoutSubmitted_content_changesInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutSubmitted_content_changesInput;
    upsert?: Prisma.AdminUserUpsertWithoutSubmitted_content_changesInput;
    connect?: Prisma.AdminUserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AdminUserUpdateToOneWithWhereWithoutSubmitted_content_changesInput, Prisma.AdminUserUpdateWithoutSubmitted_content_changesInput>, Prisma.AdminUserUncheckedUpdateWithoutSubmitted_content_changesInput>;
};
export type AdminUserUpdateOneWithoutReviewed_content_changesNestedInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutReviewed_content_changesInput, Prisma.AdminUserUncheckedCreateWithoutReviewed_content_changesInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutReviewed_content_changesInput;
    upsert?: Prisma.AdminUserUpsertWithoutReviewed_content_changesInput;
    disconnect?: Prisma.AdminUserWhereInput | boolean;
    delete?: Prisma.AdminUserWhereInput | boolean;
    connect?: Prisma.AdminUserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AdminUserUpdateToOneWithWhereWithoutReviewed_content_changesInput, Prisma.AdminUserUpdateWithoutReviewed_content_changesInput>, Prisma.AdminUserUncheckedUpdateWithoutReviewed_content_changesInput>;
};
export type AdminUserCreateNestedOneWithoutSaced_tokenInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutSaced_tokenInput, Prisma.AdminUserUncheckedCreateWithoutSaced_tokenInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutSaced_tokenInput;
    connect?: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserUpdateOneRequiredWithoutSaced_tokenNestedInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutSaced_tokenInput, Prisma.AdminUserUncheckedCreateWithoutSaced_tokenInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutSaced_tokenInput;
    upsert?: Prisma.AdminUserUpsertWithoutSaced_tokenInput;
    connect?: Prisma.AdminUserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AdminUserUpdateToOneWithWhereWithoutSaced_tokenInput, Prisma.AdminUserUpdateWithoutSaced_tokenInput>, Prisma.AdminUserUncheckedUpdateWithoutSaced_tokenInput>;
};
export type AdminUserCreateNestedOneWithoutProgressInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutProgressInput, Prisma.AdminUserUncheckedCreateWithoutProgressInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutProgressInput;
    connect?: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserUpdateOneRequiredWithoutProgressNestedInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutProgressInput, Prisma.AdminUserUncheckedCreateWithoutProgressInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutProgressInput;
    upsert?: Prisma.AdminUserUpsertWithoutProgressInput;
    connect?: Prisma.AdminUserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AdminUserUpdateToOneWithWhereWithoutProgressInput, Prisma.AdminUserUpdateWithoutProgressInput>, Prisma.AdminUserUncheckedUpdateWithoutProgressInput>;
};
export type AdminUserCreateWithoutSubmitted_content_changesInput = {
    id?: string;
    email: string;
    name?: string | null;
    role: string;
    password?: string | null;
    google_id?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
    active?: boolean;
    saced_token?: Prisma.SavedTokenCreateNestedManyWithoutUserInput;
    progress?: Prisma.OnboardingProgressCreateNestedManyWithoutUserInput;
    reviewed_content_changes?: Prisma.ContentChangeCreateNestedManyWithoutReviewerInput;
};
export type AdminUserUncheckedCreateWithoutSubmitted_content_changesInput = {
    id?: string;
    email: string;
    name?: string | null;
    role: string;
    password?: string | null;
    google_id?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
    active?: boolean;
    saced_token?: Prisma.SavedTokenUncheckedCreateNestedManyWithoutUserInput;
    progress?: Prisma.OnboardingProgressUncheckedCreateNestedManyWithoutUserInput;
    reviewed_content_changes?: Prisma.ContentChangeUncheckedCreateNestedManyWithoutReviewerInput;
};
export type AdminUserCreateOrConnectWithoutSubmitted_content_changesInput = {
    where: Prisma.AdminUserWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutSubmitted_content_changesInput, Prisma.AdminUserUncheckedCreateWithoutSubmitted_content_changesInput>;
};
export type AdminUserCreateWithoutReviewed_content_changesInput = {
    id?: string;
    email: string;
    name?: string | null;
    role: string;
    password?: string | null;
    google_id?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
    active?: boolean;
    saced_token?: Prisma.SavedTokenCreateNestedManyWithoutUserInput;
    progress?: Prisma.OnboardingProgressCreateNestedManyWithoutUserInput;
    submitted_content_changes?: Prisma.ContentChangeCreateNestedManyWithoutSubmitterInput;
};
export type AdminUserUncheckedCreateWithoutReviewed_content_changesInput = {
    id?: string;
    email: string;
    name?: string | null;
    role: string;
    password?: string | null;
    google_id?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
    active?: boolean;
    saced_token?: Prisma.SavedTokenUncheckedCreateNestedManyWithoutUserInput;
    progress?: Prisma.OnboardingProgressUncheckedCreateNestedManyWithoutUserInput;
    submitted_content_changes?: Prisma.ContentChangeUncheckedCreateNestedManyWithoutSubmitterInput;
};
export type AdminUserCreateOrConnectWithoutReviewed_content_changesInput = {
    where: Prisma.AdminUserWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutReviewed_content_changesInput, Prisma.AdminUserUncheckedCreateWithoutReviewed_content_changesInput>;
};
export type AdminUserUpsertWithoutSubmitted_content_changesInput = {
    update: Prisma.XOR<Prisma.AdminUserUpdateWithoutSubmitted_content_changesInput, Prisma.AdminUserUncheckedUpdateWithoutSubmitted_content_changesInput>;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutSubmitted_content_changesInput, Prisma.AdminUserUncheckedCreateWithoutSubmitted_content_changesInput>;
    where?: Prisma.AdminUserWhereInput;
};
export type AdminUserUpdateToOneWithWhereWithoutSubmitted_content_changesInput = {
    where?: Prisma.AdminUserWhereInput;
    data: Prisma.XOR<Prisma.AdminUserUpdateWithoutSubmitted_content_changesInput, Prisma.AdminUserUncheckedUpdateWithoutSubmitted_content_changesInput>;
};
export type AdminUserUpdateWithoutSubmitted_content_changesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    google_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    saced_token?: Prisma.SavedTokenUpdateManyWithoutUserNestedInput;
    progress?: Prisma.OnboardingProgressUpdateManyWithoutUserNestedInput;
    reviewed_content_changes?: Prisma.ContentChangeUpdateManyWithoutReviewerNestedInput;
};
export type AdminUserUncheckedUpdateWithoutSubmitted_content_changesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    google_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    saced_token?: Prisma.SavedTokenUncheckedUpdateManyWithoutUserNestedInput;
    progress?: Prisma.OnboardingProgressUncheckedUpdateManyWithoutUserNestedInput;
    reviewed_content_changes?: Prisma.ContentChangeUncheckedUpdateManyWithoutReviewerNestedInput;
};
export type AdminUserUpsertWithoutReviewed_content_changesInput = {
    update: Prisma.XOR<Prisma.AdminUserUpdateWithoutReviewed_content_changesInput, Prisma.AdminUserUncheckedUpdateWithoutReviewed_content_changesInput>;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutReviewed_content_changesInput, Prisma.AdminUserUncheckedCreateWithoutReviewed_content_changesInput>;
    where?: Prisma.AdminUserWhereInput;
};
export type AdminUserUpdateToOneWithWhereWithoutReviewed_content_changesInput = {
    where?: Prisma.AdminUserWhereInput;
    data: Prisma.XOR<Prisma.AdminUserUpdateWithoutReviewed_content_changesInput, Prisma.AdminUserUncheckedUpdateWithoutReviewed_content_changesInput>;
};
export type AdminUserUpdateWithoutReviewed_content_changesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    google_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    saced_token?: Prisma.SavedTokenUpdateManyWithoutUserNestedInput;
    progress?: Prisma.OnboardingProgressUpdateManyWithoutUserNestedInput;
    submitted_content_changes?: Prisma.ContentChangeUpdateManyWithoutSubmitterNestedInput;
};
export type AdminUserUncheckedUpdateWithoutReviewed_content_changesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    google_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    saced_token?: Prisma.SavedTokenUncheckedUpdateManyWithoutUserNestedInput;
    progress?: Prisma.OnboardingProgressUncheckedUpdateManyWithoutUserNestedInput;
    submitted_content_changes?: Prisma.ContentChangeUncheckedUpdateManyWithoutSubmitterNestedInput;
};
export type AdminUserCreateWithoutSaced_tokenInput = {
    id?: string;
    email: string;
    name?: string | null;
    role: string;
    password?: string | null;
    google_id?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
    active?: boolean;
    progress?: Prisma.OnboardingProgressCreateNestedManyWithoutUserInput;
    submitted_content_changes?: Prisma.ContentChangeCreateNestedManyWithoutSubmitterInput;
    reviewed_content_changes?: Prisma.ContentChangeCreateNestedManyWithoutReviewerInput;
};
export type AdminUserUncheckedCreateWithoutSaced_tokenInput = {
    id?: string;
    email: string;
    name?: string | null;
    role: string;
    password?: string | null;
    google_id?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
    active?: boolean;
    progress?: Prisma.OnboardingProgressUncheckedCreateNestedManyWithoutUserInput;
    submitted_content_changes?: Prisma.ContentChangeUncheckedCreateNestedManyWithoutSubmitterInput;
    reviewed_content_changes?: Prisma.ContentChangeUncheckedCreateNestedManyWithoutReviewerInput;
};
export type AdminUserCreateOrConnectWithoutSaced_tokenInput = {
    where: Prisma.AdminUserWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutSaced_tokenInput, Prisma.AdminUserUncheckedCreateWithoutSaced_tokenInput>;
};
export type AdminUserUpsertWithoutSaced_tokenInput = {
    update: Prisma.XOR<Prisma.AdminUserUpdateWithoutSaced_tokenInput, Prisma.AdminUserUncheckedUpdateWithoutSaced_tokenInput>;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutSaced_tokenInput, Prisma.AdminUserUncheckedCreateWithoutSaced_tokenInput>;
    where?: Prisma.AdminUserWhereInput;
};
export type AdminUserUpdateToOneWithWhereWithoutSaced_tokenInput = {
    where?: Prisma.AdminUserWhereInput;
    data: Prisma.XOR<Prisma.AdminUserUpdateWithoutSaced_tokenInput, Prisma.AdminUserUncheckedUpdateWithoutSaced_tokenInput>;
};
export type AdminUserUpdateWithoutSaced_tokenInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    google_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    progress?: Prisma.OnboardingProgressUpdateManyWithoutUserNestedInput;
    submitted_content_changes?: Prisma.ContentChangeUpdateManyWithoutSubmitterNestedInput;
    reviewed_content_changes?: Prisma.ContentChangeUpdateManyWithoutReviewerNestedInput;
};
export type AdminUserUncheckedUpdateWithoutSaced_tokenInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    google_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    progress?: Prisma.OnboardingProgressUncheckedUpdateManyWithoutUserNestedInput;
    submitted_content_changes?: Prisma.ContentChangeUncheckedUpdateManyWithoutSubmitterNestedInput;
    reviewed_content_changes?: Prisma.ContentChangeUncheckedUpdateManyWithoutReviewerNestedInput;
};
export type AdminUserCreateWithoutProgressInput = {
    id?: string;
    email: string;
    name?: string | null;
    role: string;
    password?: string | null;
    google_id?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
    active?: boolean;
    saced_token?: Prisma.SavedTokenCreateNestedManyWithoutUserInput;
    submitted_content_changes?: Prisma.ContentChangeCreateNestedManyWithoutSubmitterInput;
    reviewed_content_changes?: Prisma.ContentChangeCreateNestedManyWithoutReviewerInput;
};
export type AdminUserUncheckedCreateWithoutProgressInput = {
    id?: string;
    email: string;
    name?: string | null;
    role: string;
    password?: string | null;
    google_id?: string | null;
    created_at?: Date | string;
    updated_at?: Date | string;
    active?: boolean;
    saced_token?: Prisma.SavedTokenUncheckedCreateNestedManyWithoutUserInput;
    submitted_content_changes?: Prisma.ContentChangeUncheckedCreateNestedManyWithoutSubmitterInput;
    reviewed_content_changes?: Prisma.ContentChangeUncheckedCreateNestedManyWithoutReviewerInput;
};
export type AdminUserCreateOrConnectWithoutProgressInput = {
    where: Prisma.AdminUserWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutProgressInput, Prisma.AdminUserUncheckedCreateWithoutProgressInput>;
};
export type AdminUserUpsertWithoutProgressInput = {
    update: Prisma.XOR<Prisma.AdminUserUpdateWithoutProgressInput, Prisma.AdminUserUncheckedUpdateWithoutProgressInput>;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutProgressInput, Prisma.AdminUserUncheckedCreateWithoutProgressInput>;
    where?: Prisma.AdminUserWhereInput;
};
export type AdminUserUpdateToOneWithWhereWithoutProgressInput = {
    where?: Prisma.AdminUserWhereInput;
    data: Prisma.XOR<Prisma.AdminUserUpdateWithoutProgressInput, Prisma.AdminUserUncheckedUpdateWithoutProgressInput>;
};
export type AdminUserUpdateWithoutProgressInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    google_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    saced_token?: Prisma.SavedTokenUpdateManyWithoutUserNestedInput;
    submitted_content_changes?: Prisma.ContentChangeUpdateManyWithoutSubmitterNestedInput;
    reviewed_content_changes?: Prisma.ContentChangeUpdateManyWithoutReviewerNestedInput;
};
export type AdminUserUncheckedUpdateWithoutProgressInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    google_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    saced_token?: Prisma.SavedTokenUncheckedUpdateManyWithoutUserNestedInput;
    submitted_content_changes?: Prisma.ContentChangeUncheckedUpdateManyWithoutSubmitterNestedInput;
    reviewed_content_changes?: Prisma.ContentChangeUncheckedUpdateManyWithoutReviewerNestedInput;
};
export type AdminUserCountOutputType = {
    saced_token: number;
    progress: number;
    submitted_content_changes: number;
    reviewed_content_changes: number;
};
export type AdminUserCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    saced_token?: boolean | AdminUserCountOutputTypeCountSaced_tokenArgs;
    progress?: boolean | AdminUserCountOutputTypeCountProgressArgs;
    submitted_content_changes?: boolean | AdminUserCountOutputTypeCountSubmitted_content_changesArgs;
    reviewed_content_changes?: boolean | AdminUserCountOutputTypeCountReviewed_content_changesArgs;
};
export type AdminUserCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserCountOutputTypeSelect<ExtArgs> | null;
};
export type AdminUserCountOutputTypeCountSaced_tokenArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SavedTokenWhereInput;
};
export type AdminUserCountOutputTypeCountProgressArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OnboardingProgressWhereInput;
};
export type AdminUserCountOutputTypeCountSubmitted_content_changesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentChangeWhereInput;
};
export type AdminUserCountOutputTypeCountReviewed_content_changesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentChangeWhereInput;
};
export type AdminUserSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    name?: boolean;
    role?: boolean;
    password?: boolean;
    google_id?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    active?: boolean;
    saced_token?: boolean | Prisma.AdminUser$saced_tokenArgs<ExtArgs>;
    progress?: boolean | Prisma.AdminUser$progressArgs<ExtArgs>;
    submitted_content_changes?: boolean | Prisma.AdminUser$submitted_content_changesArgs<ExtArgs>;
    reviewed_content_changes?: boolean | Prisma.AdminUser$reviewed_content_changesArgs<ExtArgs>;
    _count?: boolean | Prisma.AdminUserCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["adminUser"]>;
export type AdminUserSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    name?: boolean;
    role?: boolean;
    password?: boolean;
    google_id?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    active?: boolean;
}, ExtArgs["result"]["adminUser"]>;
export type AdminUserSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    name?: boolean;
    role?: boolean;
    password?: boolean;
    google_id?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    active?: boolean;
}, ExtArgs["result"]["adminUser"]>;
export type AdminUserSelectScalar = {
    id?: boolean;
    email?: boolean;
    name?: boolean;
    role?: boolean;
    password?: boolean;
    google_id?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    active?: boolean;
};
export type AdminUserOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "email" | "name" | "role" | "password" | "google_id" | "created_at" | "updated_at" | "active", ExtArgs["result"]["adminUser"]>;
export type AdminUserInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    saced_token?: boolean | Prisma.AdminUser$saced_tokenArgs<ExtArgs>;
    progress?: boolean | Prisma.AdminUser$progressArgs<ExtArgs>;
    submitted_content_changes?: boolean | Prisma.AdminUser$submitted_content_changesArgs<ExtArgs>;
    reviewed_content_changes?: boolean | Prisma.AdminUser$reviewed_content_changesArgs<ExtArgs>;
    _count?: boolean | Prisma.AdminUserCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AdminUserIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type AdminUserIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $AdminUserPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AdminUser";
    objects: {
        saced_token: Prisma.$SavedTokenPayload<ExtArgs>[];
        progress: Prisma.$OnboardingProgressPayload<ExtArgs>[];
        submitted_content_changes: Prisma.$ContentChangePayload<ExtArgs>[];
        reviewed_content_changes: Prisma.$ContentChangePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        email: string;
        name: string | null;
        role: string;
        password: string | null;
        google_id: string | null;
        created_at: Date;
        updated_at: Date;
        active: boolean;
    }, ExtArgs["result"]["adminUser"]>;
    composites: {};
};
export type AdminUserGetPayload<S extends boolean | null | undefined | AdminUserDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AdminUserPayload, S>;
export type AdminUserCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AdminUserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AdminUserCountAggregateInputType | true;
};
export interface AdminUserDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AdminUser'];
        meta: {
            name: 'AdminUser';
        };
    };
    findUnique<T extends AdminUserFindUniqueArgs>(args: Prisma.SelectSubset<T, AdminUserFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AdminUserFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AdminUserFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AdminUserFindFirstArgs>(args?: Prisma.SelectSubset<T, AdminUserFindFirstArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AdminUserFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AdminUserFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AdminUserFindManyArgs>(args?: Prisma.SelectSubset<T, AdminUserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AdminUserCreateArgs>(args: Prisma.SelectSubset<T, AdminUserCreateArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AdminUserCreateManyArgs>(args?: Prisma.SelectSubset<T, AdminUserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AdminUserCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AdminUserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AdminUserDeleteArgs>(args: Prisma.SelectSubset<T, AdminUserDeleteArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AdminUserUpdateArgs>(args: Prisma.SelectSubset<T, AdminUserUpdateArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AdminUserDeleteManyArgs>(args?: Prisma.SelectSubset<T, AdminUserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AdminUserUpdateManyArgs>(args: Prisma.SelectSubset<T, AdminUserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AdminUserUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AdminUserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AdminUserUpsertArgs>(args: Prisma.SelectSubset<T, AdminUserUpsertArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AdminUserCountArgs>(args?: Prisma.Subset<T, AdminUserCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AdminUserCountAggregateOutputType> : number>;
    aggregate<T extends AdminUserAggregateArgs>(args: Prisma.Subset<T, AdminUserAggregateArgs>): Prisma.PrismaPromise<GetAdminUserAggregateType<T>>;
    groupBy<T extends AdminUserGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AdminUserGroupByArgs['orderBy'];
    } : {
        orderBy?: AdminUserGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AdminUserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdminUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AdminUserFieldRefs;
}
export interface Prisma__AdminUserClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    saced_token<T extends Prisma.AdminUser$saced_tokenArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AdminUser$saced_tokenArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SavedTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    progress<T extends Prisma.AdminUser$progressArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AdminUser$progressArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OnboardingProgressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    submitted_content_changes<T extends Prisma.AdminUser$submitted_content_changesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AdminUser$submitted_content_changesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    reviewed_content_changes<T extends Prisma.AdminUser$reviewed_content_changesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AdminUser$reviewed_content_changesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentChangePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AdminUserFieldRefs {
    readonly id: Prisma.FieldRef<"AdminUser", 'String'>;
    readonly email: Prisma.FieldRef<"AdminUser", 'String'>;
    readonly name: Prisma.FieldRef<"AdminUser", 'String'>;
    readonly role: Prisma.FieldRef<"AdminUser", 'String'>;
    readonly password: Prisma.FieldRef<"AdminUser", 'String'>;
    readonly google_id: Prisma.FieldRef<"AdminUser", 'String'>;
    readonly created_at: Prisma.FieldRef<"AdminUser", 'DateTime'>;
    readonly updated_at: Prisma.FieldRef<"AdminUser", 'DateTime'>;
    readonly active: Prisma.FieldRef<"AdminUser", 'Boolean'>;
}
export type AdminUserFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where?: Prisma.AdminUserWhereInput;
    orderBy?: Prisma.AdminUserOrderByWithRelationInput | Prisma.AdminUserOrderByWithRelationInput[];
    cursor?: Prisma.AdminUserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AdminUserScalarFieldEnum | Prisma.AdminUserScalarFieldEnum[];
};
export type AdminUserFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where?: Prisma.AdminUserWhereInput;
    orderBy?: Prisma.AdminUserOrderByWithRelationInput | Prisma.AdminUserOrderByWithRelationInput[];
    cursor?: Prisma.AdminUserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AdminUserScalarFieldEnum | Prisma.AdminUserScalarFieldEnum[];
};
export type AdminUserFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where?: Prisma.AdminUserWhereInput;
    orderBy?: Prisma.AdminUserOrderByWithRelationInput | Prisma.AdminUserOrderByWithRelationInput[];
    cursor?: Prisma.AdminUserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AdminUserScalarFieldEnum | Prisma.AdminUserScalarFieldEnum[];
};
export type AdminUserCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AdminUserCreateInput, Prisma.AdminUserUncheckedCreateInput>;
};
export type AdminUserCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AdminUserCreateManyInput | Prisma.AdminUserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AdminUserCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    data: Prisma.AdminUserCreateManyInput | Prisma.AdminUserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AdminUserUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AdminUserUpdateInput, Prisma.AdminUserUncheckedUpdateInput>;
    where: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AdminUserUpdateManyMutationInput, Prisma.AdminUserUncheckedUpdateManyInput>;
    where?: Prisma.AdminUserWhereInput;
    limit?: number;
};
export type AdminUserUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AdminUserUpdateManyMutationInput, Prisma.AdminUserUncheckedUpdateManyInput>;
    where?: Prisma.AdminUserWhereInput;
    limit?: number;
};
export type AdminUserUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where: Prisma.AdminUserWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdminUserCreateInput, Prisma.AdminUserUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AdminUserUpdateInput, Prisma.AdminUserUncheckedUpdateInput>;
};
export type AdminUserDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdminUserWhereInput;
    limit?: number;
};
export type AdminUser$saced_tokenArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AdminUser$progressArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingProgressSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingProgressOmit<ExtArgs> | null;
    include?: Prisma.OnboardingProgressInclude<ExtArgs> | null;
    where?: Prisma.OnboardingProgressWhereInput;
    orderBy?: Prisma.OnboardingProgressOrderByWithRelationInput | Prisma.OnboardingProgressOrderByWithRelationInput[];
    cursor?: Prisma.OnboardingProgressWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OnboardingProgressScalarFieldEnum | Prisma.OnboardingProgressScalarFieldEnum[];
};
export type AdminUser$submitted_content_changesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AdminUser$reviewed_content_changesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AdminUserDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
};
