"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.defineExtension = exports.JsonNullValueFilter = exports.NullsOrder = exports.QueryMode = exports.NullableJsonNullValueInput = exports.JsonNullValueInput = exports.SortOrder = exports.OnboardingProgressScalarFieldEnum = exports.OnboardingStepScalarFieldEnum = exports.OnboardingTourScalarFieldEnum = exports.AgendaScalarFieldEnum = exports.GalleryPhotoScalarFieldEnum = exports.SavedTokenScalarFieldEnum = exports.ContentChangeScalarFieldEnum = exports.AdminUserScalarFieldEnum = exports.SocialLinkScalarFieldEnum = exports.CareerHistoryScalarFieldEnum = exports.NewsScalarFieldEnum = exports.EpisodeScalarFieldEnum = exports.SkillsScalarFieldEnum = exports.ProfileScalarFieldEnum = exports.PostScalarFieldEnum = exports.CategoryScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
const runtime = __importStar(require("@prisma/client/runtime/client"));
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
exports.prismaVersion = {
    client: "7.10.1",
    engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    Category: 'Category',
    Post: 'Post',
    Profile: 'Profile',
    Skills: 'Skills',
    Episode: 'Episode',
    News: 'News',
    CareerHistory: 'CareerHistory',
    SocialLink: 'SocialLink',
    AdminUser: 'AdminUser',
    ContentChange: 'ContentChange',
    SavedToken: 'SavedToken',
    GalleryPhoto: 'GalleryPhoto',
    Agenda: 'Agenda',
    OnboardingTour: 'OnboardingTour',
    OnboardingStep: 'OnboardingStep',
    OnboardingProgress: 'OnboardingProgress'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.CategoryScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.PostScalarFieldEnum = {
    id: 'id',
    title: 'title',
    slug: 'slug',
    excerpt: 'excerpt',
    content: 'content',
    capa_url: 'capa_url',
    published_at: 'published_at',
    created_at: 'created_at',
    updated_at: 'updated_at',
    category_id: 'category_id'
};
exports.ProfileScalarFieldEnum = {
    id: 'id',
    tagline: 'tagline',
    title: 'title',
    quote: 'quote',
    bio: 'bio',
    bio_description: 'bio_description',
    location: 'location',
    experience_years: 'experience_years',
    photo_url: 'photo_url',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.SkillsScalarFieldEnum = {
    id: 'id',
    name: 'name',
    percentage: 'percentage',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.EpisodeScalarFieldEnum = {
    id: 'id',
    title: 'title',
    description: 'description',
    duration: 'duration',
    published_at: 'published_at',
    capa: 'capa',
    thumbnail_url: 'thumbnail_url',
    external_link: 'external_link',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.NewsScalarFieldEnum = {
    id: 'id',
    title: 'title',
    source_name: 'source_name',
    description: 'description',
    published_at: 'published_at',
    thumbnail_url: 'thumbnail_url',
    capa: 'capa',
    external_link: 'external_link',
    category: 'category',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.CareerHistoryScalarFieldEnum = {
    id: 'id',
    role: 'role',
    company: 'company',
    period: 'period',
    description: 'description',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.SocialLinkScalarFieldEnum = {
    id: 'id',
    platform: 'platform',
    profile_url: 'profile_url',
    icon_name: 'icon_name',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.AdminUserScalarFieldEnum = {
    id: 'id',
    email: 'email',
    name: 'name',
    role: 'role',
    password: 'password',
    google_id: 'google_id',
    created_at: 'created_at',
    updated_at: 'updated_at',
    active: 'active'
};
exports.ContentChangeScalarFieldEnum = {
    id: 'id',
    resource: 'resource',
    operation: 'operation',
    target_id: 'target_id',
    payload: 'payload',
    submitted_by: 'submitted_by',
    submitted_at: 'submitted_at',
    target_updated_at: 'target_updated_at',
    status: 'status',
    reviewed_by: 'reviewed_by',
    reviewed_at: 'reviewed_at',
    review_note: 'review_note'
};
exports.SavedTokenScalarFieldEnum = {
    id: 'id',
    user_id: 'user_id',
    expiresAt: 'expiresAt',
    token: 'token',
    purpose: 'purpose',
    usedAt: 'usedAt',
    attempts: 'attempts'
};
exports.GalleryPhotoScalarFieldEnum = {
    id: 'id',
    slot: 'slot',
    image_url: 'image_url',
    position: 'position',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.AgendaScalarFieldEnum = {
    id: 'id',
    data: 'data',
    evento: 'evento',
    tipo: 'tipo',
    descricao: 'descricao',
    local: 'local',
    status: 'status',
    link: 'link',
    imagem: 'imagem',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.OnboardingTourScalarFieldEnum = {
    id: 'id',
    key: 'key',
    version: 'version',
    title: 'title',
    description: 'description',
    isActive: 'isActive',
    createdAt: 'createdAt'
};
exports.OnboardingStepScalarFieldEnum = {
    id: 'id',
    tourId: 'tourId',
    key: 'key',
    order: 'order',
    target: 'target',
    title: 'title',
    description: 'description',
    side: 'side',
    config: 'config'
};
exports.OnboardingProgressScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    tourId: 'tourId',
    currentStepKey: 'currentStepKey',
    status: 'status',
    startedAt: 'startedAt',
    completedAt: 'completedAt',
    updatedAt: 'updatedAt'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.JsonNullValueInput = {
    JsonNull: exports.JsonNull
};
exports.NullableJsonNullValueInput = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.JsonNullValueFilter = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull,
    AnyNull: exports.AnyNull
};
exports.defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map