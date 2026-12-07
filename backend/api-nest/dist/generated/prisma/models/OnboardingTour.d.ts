import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type OnboardingTourModel = runtime.Types.Result.DefaultSelection<Prisma.$OnboardingTourPayload>;
export type AggregateOnboardingTour = {
    _count: OnboardingTourCountAggregateOutputType | null;
    _min: OnboardingTourMinAggregateOutputType | null;
    _max: OnboardingTourMaxAggregateOutputType | null;
};
export type OnboardingTourMinAggregateOutputType = {
    id: string | null;
    key: string | null;
    version: string | null;
    title: string | null;
    description: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
};
export type OnboardingTourMaxAggregateOutputType = {
    id: string | null;
    key: string | null;
    version: string | null;
    title: string | null;
    description: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
};
export type OnboardingTourCountAggregateOutputType = {
    id: number;
    key: number;
    version: number;
    title: number;
    description: number;
    isActive: number;
    createdAt: number;
    _all: number;
};
export type OnboardingTourMinAggregateInputType = {
    id?: true;
    key?: true;
    version?: true;
    title?: true;
    description?: true;
    isActive?: true;
    createdAt?: true;
};
export type OnboardingTourMaxAggregateInputType = {
    id?: true;
    key?: true;
    version?: true;
    title?: true;
    description?: true;
    isActive?: true;
    createdAt?: true;
};
export type OnboardingTourCountAggregateInputType = {
    id?: true;
    key?: true;
    version?: true;
    title?: true;
    description?: true;
    isActive?: true;
    createdAt?: true;
    _all?: true;
};
export type OnboardingTourAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OnboardingTourWhereInput;
    orderBy?: Prisma.OnboardingTourOrderByWithRelationInput | Prisma.OnboardingTourOrderByWithRelationInput[];
    cursor?: Prisma.OnboardingTourWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | OnboardingTourCountAggregateInputType;
    _min?: OnboardingTourMinAggregateInputType;
    _max?: OnboardingTourMaxAggregateInputType;
};
export type GetOnboardingTourAggregateType<T extends OnboardingTourAggregateArgs> = {
    [P in keyof T & keyof AggregateOnboardingTour]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateOnboardingTour[P]> : Prisma.GetScalarType<T[P], AggregateOnboardingTour[P]>;
};
export type OnboardingTourGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OnboardingTourWhereInput;
    orderBy?: Prisma.OnboardingTourOrderByWithAggregationInput | Prisma.OnboardingTourOrderByWithAggregationInput[];
    by: Prisma.OnboardingTourScalarFieldEnum[] | Prisma.OnboardingTourScalarFieldEnum;
    having?: Prisma.OnboardingTourScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: OnboardingTourCountAggregateInputType | true;
    _min?: OnboardingTourMinAggregateInputType;
    _max?: OnboardingTourMaxAggregateInputType;
};
export type OnboardingTourGroupByOutputType = {
    id: string;
    key: string;
    version: string;
    title: string;
    description: string;
    isActive: boolean;
    createdAt: Date;
    _count: OnboardingTourCountAggregateOutputType | null;
    _min: OnboardingTourMinAggregateOutputType | null;
    _max: OnboardingTourMaxAggregateOutputType | null;
};
export type GetOnboardingTourGroupByPayload<T extends OnboardingTourGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<OnboardingTourGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof OnboardingTourGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], OnboardingTourGroupByOutputType[P]> : Prisma.GetScalarType<T[P], OnboardingTourGroupByOutputType[P]>;
}>>;
export type OnboardingTourWhereInput = {
    AND?: Prisma.OnboardingTourWhereInput | Prisma.OnboardingTourWhereInput[];
    OR?: Prisma.OnboardingTourWhereInput[];
    NOT?: Prisma.OnboardingTourWhereInput | Prisma.OnboardingTourWhereInput[];
    id?: Prisma.StringFilter<"OnboardingTour"> | string;
    key?: Prisma.StringFilter<"OnboardingTour"> | string;
    version?: Prisma.StringFilter<"OnboardingTour"> | string;
    title?: Prisma.StringFilter<"OnboardingTour"> | string;
    description?: Prisma.StringFilter<"OnboardingTour"> | string;
    isActive?: Prisma.BoolFilter<"OnboardingTour"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"OnboardingTour"> | Date | string;
    steps?: Prisma.OnboardingStepListRelationFilter;
    progress?: Prisma.OnboardingProgressListRelationFilter;
};
export type OnboardingTourOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    steps?: Prisma.OnboardingStepOrderByRelationAggregateInput;
    progress?: Prisma.OnboardingProgressOrderByRelationAggregateInput;
};
export type OnboardingTourWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    key_version?: Prisma.OnboardingTourKeyVersionCompoundUniqueInput;
    AND?: Prisma.OnboardingTourWhereInput | Prisma.OnboardingTourWhereInput[];
    OR?: Prisma.OnboardingTourWhereInput[];
    NOT?: Prisma.OnboardingTourWhereInput | Prisma.OnboardingTourWhereInput[];
    key?: Prisma.StringFilter<"OnboardingTour"> | string;
    version?: Prisma.StringFilter<"OnboardingTour"> | string;
    title?: Prisma.StringFilter<"OnboardingTour"> | string;
    description?: Prisma.StringFilter<"OnboardingTour"> | string;
    isActive?: Prisma.BoolFilter<"OnboardingTour"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"OnboardingTour"> | Date | string;
    steps?: Prisma.OnboardingStepListRelationFilter;
    progress?: Prisma.OnboardingProgressListRelationFilter;
}, "id" | "key_version">;
export type OnboardingTourOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.OnboardingTourCountOrderByAggregateInput;
    _max?: Prisma.OnboardingTourMaxOrderByAggregateInput;
    _min?: Prisma.OnboardingTourMinOrderByAggregateInput;
};
export type OnboardingTourScalarWhereWithAggregatesInput = {
    AND?: Prisma.OnboardingTourScalarWhereWithAggregatesInput | Prisma.OnboardingTourScalarWhereWithAggregatesInput[];
    OR?: Prisma.OnboardingTourScalarWhereWithAggregatesInput[];
    NOT?: Prisma.OnboardingTourScalarWhereWithAggregatesInput | Prisma.OnboardingTourScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"OnboardingTour"> | string;
    key?: Prisma.StringWithAggregatesFilter<"OnboardingTour"> | string;
    version?: Prisma.StringWithAggregatesFilter<"OnboardingTour"> | string;
    title?: Prisma.StringWithAggregatesFilter<"OnboardingTour"> | string;
    description?: Prisma.StringWithAggregatesFilter<"OnboardingTour"> | string;
    isActive?: Prisma.BoolWithAggregatesFilter<"OnboardingTour"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"OnboardingTour"> | Date | string;
};
export type OnboardingTourCreateInput = {
    id?: string;
    key: string;
    version: string;
    title: string;
    description: string;
    isActive?: boolean;
    createdAt?: Date | string;
    steps?: Prisma.OnboardingStepCreateNestedManyWithoutTourInput;
    progress?: Prisma.OnboardingProgressCreateNestedManyWithoutTourInput;
};
export type OnboardingTourUncheckedCreateInput = {
    id?: string;
    key: string;
    version: string;
    title: string;
    description: string;
    isActive?: boolean;
    createdAt?: Date | string;
    steps?: Prisma.OnboardingStepUncheckedCreateNestedManyWithoutTourInput;
    progress?: Prisma.OnboardingProgressUncheckedCreateNestedManyWithoutTourInput;
};
export type OnboardingTourUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    steps?: Prisma.OnboardingStepUpdateManyWithoutTourNestedInput;
    progress?: Prisma.OnboardingProgressUpdateManyWithoutTourNestedInput;
};
export type OnboardingTourUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    steps?: Prisma.OnboardingStepUncheckedUpdateManyWithoutTourNestedInput;
    progress?: Prisma.OnboardingProgressUncheckedUpdateManyWithoutTourNestedInput;
};
export type OnboardingTourCreateManyInput = {
    id?: string;
    key: string;
    version: string;
    title: string;
    description: string;
    isActive?: boolean;
    createdAt?: Date | string;
};
export type OnboardingTourUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OnboardingTourUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OnboardingTourKeyVersionCompoundUniqueInput = {
    key: string;
    version: string;
};
export type OnboardingTourCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type OnboardingTourMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type OnboardingTourMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type OnboardingTourScalarRelationFilter = {
    is?: Prisma.OnboardingTourWhereInput;
    isNot?: Prisma.OnboardingTourWhereInput;
};
export type OnboardingTourCreateNestedOneWithoutStepsInput = {
    create?: Prisma.XOR<Prisma.OnboardingTourCreateWithoutStepsInput, Prisma.OnboardingTourUncheckedCreateWithoutStepsInput>;
    connectOrCreate?: Prisma.OnboardingTourCreateOrConnectWithoutStepsInput;
    connect?: Prisma.OnboardingTourWhereUniqueInput;
};
export type OnboardingTourUpdateOneRequiredWithoutStepsNestedInput = {
    create?: Prisma.XOR<Prisma.OnboardingTourCreateWithoutStepsInput, Prisma.OnboardingTourUncheckedCreateWithoutStepsInput>;
    connectOrCreate?: Prisma.OnboardingTourCreateOrConnectWithoutStepsInput;
    upsert?: Prisma.OnboardingTourUpsertWithoutStepsInput;
    connect?: Prisma.OnboardingTourWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.OnboardingTourUpdateToOneWithWhereWithoutStepsInput, Prisma.OnboardingTourUpdateWithoutStepsInput>, Prisma.OnboardingTourUncheckedUpdateWithoutStepsInput>;
};
export type OnboardingTourCreateNestedOneWithoutProgressInput = {
    create?: Prisma.XOR<Prisma.OnboardingTourCreateWithoutProgressInput, Prisma.OnboardingTourUncheckedCreateWithoutProgressInput>;
    connectOrCreate?: Prisma.OnboardingTourCreateOrConnectWithoutProgressInput;
    connect?: Prisma.OnboardingTourWhereUniqueInput;
};
export type OnboardingTourUpdateOneRequiredWithoutProgressNestedInput = {
    create?: Prisma.XOR<Prisma.OnboardingTourCreateWithoutProgressInput, Prisma.OnboardingTourUncheckedCreateWithoutProgressInput>;
    connectOrCreate?: Prisma.OnboardingTourCreateOrConnectWithoutProgressInput;
    upsert?: Prisma.OnboardingTourUpsertWithoutProgressInput;
    connect?: Prisma.OnboardingTourWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.OnboardingTourUpdateToOneWithWhereWithoutProgressInput, Prisma.OnboardingTourUpdateWithoutProgressInput>, Prisma.OnboardingTourUncheckedUpdateWithoutProgressInput>;
};
export type OnboardingTourCreateWithoutStepsInput = {
    id?: string;
    key: string;
    version: string;
    title: string;
    description: string;
    isActive?: boolean;
    createdAt?: Date | string;
    progress?: Prisma.OnboardingProgressCreateNestedManyWithoutTourInput;
};
export type OnboardingTourUncheckedCreateWithoutStepsInput = {
    id?: string;
    key: string;
    version: string;
    title: string;
    description: string;
    isActive?: boolean;
    createdAt?: Date | string;
    progress?: Prisma.OnboardingProgressUncheckedCreateNestedManyWithoutTourInput;
};
export type OnboardingTourCreateOrConnectWithoutStepsInput = {
    where: Prisma.OnboardingTourWhereUniqueInput;
    create: Prisma.XOR<Prisma.OnboardingTourCreateWithoutStepsInput, Prisma.OnboardingTourUncheckedCreateWithoutStepsInput>;
};
export type OnboardingTourUpsertWithoutStepsInput = {
    update: Prisma.XOR<Prisma.OnboardingTourUpdateWithoutStepsInput, Prisma.OnboardingTourUncheckedUpdateWithoutStepsInput>;
    create: Prisma.XOR<Prisma.OnboardingTourCreateWithoutStepsInput, Prisma.OnboardingTourUncheckedCreateWithoutStepsInput>;
    where?: Prisma.OnboardingTourWhereInput;
};
export type OnboardingTourUpdateToOneWithWhereWithoutStepsInput = {
    where?: Prisma.OnboardingTourWhereInput;
    data: Prisma.XOR<Prisma.OnboardingTourUpdateWithoutStepsInput, Prisma.OnboardingTourUncheckedUpdateWithoutStepsInput>;
};
export type OnboardingTourUpdateWithoutStepsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    progress?: Prisma.OnboardingProgressUpdateManyWithoutTourNestedInput;
};
export type OnboardingTourUncheckedUpdateWithoutStepsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    progress?: Prisma.OnboardingProgressUncheckedUpdateManyWithoutTourNestedInput;
};
export type OnboardingTourCreateWithoutProgressInput = {
    id?: string;
    key: string;
    version: string;
    title: string;
    description: string;
    isActive?: boolean;
    createdAt?: Date | string;
    steps?: Prisma.OnboardingStepCreateNestedManyWithoutTourInput;
};
export type OnboardingTourUncheckedCreateWithoutProgressInput = {
    id?: string;
    key: string;
    version: string;
    title: string;
    description: string;
    isActive?: boolean;
    createdAt?: Date | string;
    steps?: Prisma.OnboardingStepUncheckedCreateNestedManyWithoutTourInput;
};
export type OnboardingTourCreateOrConnectWithoutProgressInput = {
    where: Prisma.OnboardingTourWhereUniqueInput;
    create: Prisma.XOR<Prisma.OnboardingTourCreateWithoutProgressInput, Prisma.OnboardingTourUncheckedCreateWithoutProgressInput>;
};
export type OnboardingTourUpsertWithoutProgressInput = {
    update: Prisma.XOR<Prisma.OnboardingTourUpdateWithoutProgressInput, Prisma.OnboardingTourUncheckedUpdateWithoutProgressInput>;
    create: Prisma.XOR<Prisma.OnboardingTourCreateWithoutProgressInput, Prisma.OnboardingTourUncheckedCreateWithoutProgressInput>;
    where?: Prisma.OnboardingTourWhereInput;
};
export type OnboardingTourUpdateToOneWithWhereWithoutProgressInput = {
    where?: Prisma.OnboardingTourWhereInput;
    data: Prisma.XOR<Prisma.OnboardingTourUpdateWithoutProgressInput, Prisma.OnboardingTourUncheckedUpdateWithoutProgressInput>;
};
export type OnboardingTourUpdateWithoutProgressInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    steps?: Prisma.OnboardingStepUpdateManyWithoutTourNestedInput;
};
export type OnboardingTourUncheckedUpdateWithoutProgressInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    steps?: Prisma.OnboardingStepUncheckedUpdateManyWithoutTourNestedInput;
};
export type OnboardingTourCountOutputType = {
    steps: number;
    progress: number;
};
export type OnboardingTourCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    steps?: boolean | OnboardingTourCountOutputTypeCountStepsArgs;
    progress?: boolean | OnboardingTourCountOutputTypeCountProgressArgs;
};
export type OnboardingTourCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourCountOutputTypeSelect<ExtArgs> | null;
};
export type OnboardingTourCountOutputTypeCountStepsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OnboardingStepWhereInput;
};
export type OnboardingTourCountOutputTypeCountProgressArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OnboardingProgressWhereInput;
};
export type OnboardingTourSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    key?: boolean;
    version?: boolean;
    title?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    steps?: boolean | Prisma.OnboardingTour$stepsArgs<ExtArgs>;
    progress?: boolean | Prisma.OnboardingTour$progressArgs<ExtArgs>;
    _count?: boolean | Prisma.OnboardingTourCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["onboardingTour"]>;
export type OnboardingTourSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    key?: boolean;
    version?: boolean;
    title?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["onboardingTour"]>;
export type OnboardingTourSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    key?: boolean;
    version?: boolean;
    title?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["onboardingTour"]>;
export type OnboardingTourSelectScalar = {
    id?: boolean;
    key?: boolean;
    version?: boolean;
    title?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
};
export type OnboardingTourOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "key" | "version" | "title" | "description" | "isActive" | "createdAt", ExtArgs["result"]["onboardingTour"]>;
export type OnboardingTourInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    steps?: boolean | Prisma.OnboardingTour$stepsArgs<ExtArgs>;
    progress?: boolean | Prisma.OnboardingTour$progressArgs<ExtArgs>;
    _count?: boolean | Prisma.OnboardingTourCountOutputTypeDefaultArgs<ExtArgs>;
};
export type OnboardingTourIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type OnboardingTourIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $OnboardingTourPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "OnboardingTour";
    objects: {
        steps: Prisma.$OnboardingStepPayload<ExtArgs>[];
        progress: Prisma.$OnboardingProgressPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        key: string;
        version: string;
        title: string;
        description: string;
        isActive: boolean;
        createdAt: Date;
    }, ExtArgs["result"]["onboardingTour"]>;
    composites: {};
};
export type OnboardingTourGetPayload<S extends boolean | null | undefined | OnboardingTourDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload, S>;
export type OnboardingTourCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<OnboardingTourFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: OnboardingTourCountAggregateInputType | true;
};
export interface OnboardingTourDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['OnboardingTour'];
        meta: {
            name: 'OnboardingTour';
        };
    };
    findUnique<T extends OnboardingTourFindUniqueArgs>(args: Prisma.SelectSubset<T, OnboardingTourFindUniqueArgs<ExtArgs>>): Prisma.Prisma__OnboardingTourClient<runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends OnboardingTourFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, OnboardingTourFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__OnboardingTourClient<runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends OnboardingTourFindFirstArgs>(args?: Prisma.SelectSubset<T, OnboardingTourFindFirstArgs<ExtArgs>>): Prisma.Prisma__OnboardingTourClient<runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends OnboardingTourFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, OnboardingTourFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__OnboardingTourClient<runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends OnboardingTourFindManyArgs>(args?: Prisma.SelectSubset<T, OnboardingTourFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends OnboardingTourCreateArgs>(args: Prisma.SelectSubset<T, OnboardingTourCreateArgs<ExtArgs>>): Prisma.Prisma__OnboardingTourClient<runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends OnboardingTourCreateManyArgs>(args?: Prisma.SelectSubset<T, OnboardingTourCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends OnboardingTourCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, OnboardingTourCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends OnboardingTourDeleteArgs>(args: Prisma.SelectSubset<T, OnboardingTourDeleteArgs<ExtArgs>>): Prisma.Prisma__OnboardingTourClient<runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends OnboardingTourUpdateArgs>(args: Prisma.SelectSubset<T, OnboardingTourUpdateArgs<ExtArgs>>): Prisma.Prisma__OnboardingTourClient<runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends OnboardingTourDeleteManyArgs>(args?: Prisma.SelectSubset<T, OnboardingTourDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends OnboardingTourUpdateManyArgs>(args: Prisma.SelectSubset<T, OnboardingTourUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends OnboardingTourUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, OnboardingTourUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends OnboardingTourUpsertArgs>(args: Prisma.SelectSubset<T, OnboardingTourUpsertArgs<ExtArgs>>): Prisma.Prisma__OnboardingTourClient<runtime.Types.Result.GetResult<Prisma.$OnboardingTourPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends OnboardingTourCountArgs>(args?: Prisma.Subset<T, OnboardingTourCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], OnboardingTourCountAggregateOutputType> : number>;
    aggregate<T extends OnboardingTourAggregateArgs>(args: Prisma.Subset<T, OnboardingTourAggregateArgs>): Prisma.PrismaPromise<GetOnboardingTourAggregateType<T>>;
    groupBy<T extends OnboardingTourGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: OnboardingTourGroupByArgs['orderBy'];
    } : {
        orderBy?: OnboardingTourGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, OnboardingTourGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOnboardingTourGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: OnboardingTourFieldRefs;
}
export interface Prisma__OnboardingTourClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    steps<T extends Prisma.OnboardingTour$stepsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.OnboardingTour$stepsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OnboardingStepPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    progress<T extends Prisma.OnboardingTour$progressArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.OnboardingTour$progressArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OnboardingProgressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface OnboardingTourFieldRefs {
    readonly id: Prisma.FieldRef<"OnboardingTour", 'String'>;
    readonly key: Prisma.FieldRef<"OnboardingTour", 'String'>;
    readonly version: Prisma.FieldRef<"OnboardingTour", 'String'>;
    readonly title: Prisma.FieldRef<"OnboardingTour", 'String'>;
    readonly description: Prisma.FieldRef<"OnboardingTour", 'String'>;
    readonly isActive: Prisma.FieldRef<"OnboardingTour", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"OnboardingTour", 'DateTime'>;
}
export type OnboardingTourFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingTourOmit<ExtArgs> | null;
    include?: Prisma.OnboardingTourInclude<ExtArgs> | null;
    where: Prisma.OnboardingTourWhereUniqueInput;
};
export type OnboardingTourFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingTourOmit<ExtArgs> | null;
    include?: Prisma.OnboardingTourInclude<ExtArgs> | null;
    where: Prisma.OnboardingTourWhereUniqueInput;
};
export type OnboardingTourFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingTourOmit<ExtArgs> | null;
    include?: Prisma.OnboardingTourInclude<ExtArgs> | null;
    where?: Prisma.OnboardingTourWhereInput;
    orderBy?: Prisma.OnboardingTourOrderByWithRelationInput | Prisma.OnboardingTourOrderByWithRelationInput[];
    cursor?: Prisma.OnboardingTourWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OnboardingTourScalarFieldEnum | Prisma.OnboardingTourScalarFieldEnum[];
};
export type OnboardingTourFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingTourOmit<ExtArgs> | null;
    include?: Prisma.OnboardingTourInclude<ExtArgs> | null;
    where?: Prisma.OnboardingTourWhereInput;
    orderBy?: Prisma.OnboardingTourOrderByWithRelationInput | Prisma.OnboardingTourOrderByWithRelationInput[];
    cursor?: Prisma.OnboardingTourWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OnboardingTourScalarFieldEnum | Prisma.OnboardingTourScalarFieldEnum[];
};
export type OnboardingTourFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingTourOmit<ExtArgs> | null;
    include?: Prisma.OnboardingTourInclude<ExtArgs> | null;
    where?: Prisma.OnboardingTourWhereInput;
    orderBy?: Prisma.OnboardingTourOrderByWithRelationInput | Prisma.OnboardingTourOrderByWithRelationInput[];
    cursor?: Prisma.OnboardingTourWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OnboardingTourScalarFieldEnum | Prisma.OnboardingTourScalarFieldEnum[];
};
export type OnboardingTourCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingTourOmit<ExtArgs> | null;
    include?: Prisma.OnboardingTourInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OnboardingTourCreateInput, Prisma.OnboardingTourUncheckedCreateInput>;
};
export type OnboardingTourCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.OnboardingTourCreateManyInput | Prisma.OnboardingTourCreateManyInput[];
    skipDuplicates?: boolean;
};
export type OnboardingTourCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.OnboardingTourOmit<ExtArgs> | null;
    data: Prisma.OnboardingTourCreateManyInput | Prisma.OnboardingTourCreateManyInput[];
    skipDuplicates?: boolean;
};
export type OnboardingTourUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingTourOmit<ExtArgs> | null;
    include?: Prisma.OnboardingTourInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OnboardingTourUpdateInput, Prisma.OnboardingTourUncheckedUpdateInput>;
    where: Prisma.OnboardingTourWhereUniqueInput;
};
export type OnboardingTourUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.OnboardingTourUpdateManyMutationInput, Prisma.OnboardingTourUncheckedUpdateManyInput>;
    where?: Prisma.OnboardingTourWhereInput;
    limit?: number;
};
export type OnboardingTourUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.OnboardingTourOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OnboardingTourUpdateManyMutationInput, Prisma.OnboardingTourUncheckedUpdateManyInput>;
    where?: Prisma.OnboardingTourWhereInput;
    limit?: number;
};
export type OnboardingTourUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingTourOmit<ExtArgs> | null;
    include?: Prisma.OnboardingTourInclude<ExtArgs> | null;
    where: Prisma.OnboardingTourWhereUniqueInput;
    create: Prisma.XOR<Prisma.OnboardingTourCreateInput, Prisma.OnboardingTourUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.OnboardingTourUpdateInput, Prisma.OnboardingTourUncheckedUpdateInput>;
};
export type OnboardingTourDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingTourOmit<ExtArgs> | null;
    include?: Prisma.OnboardingTourInclude<ExtArgs> | null;
    where: Prisma.OnboardingTourWhereUniqueInput;
};
export type OnboardingTourDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OnboardingTourWhereInput;
    limit?: number;
};
export type OnboardingTour$stepsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type OnboardingTour$progressArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type OnboardingTourDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OnboardingTourSelect<ExtArgs> | null;
    omit?: Prisma.OnboardingTourOmit<ExtArgs> | null;
    include?: Prisma.OnboardingTourInclude<ExtArgs> | null;
};
