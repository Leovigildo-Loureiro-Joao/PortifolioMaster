import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly Category: "Category";
    readonly Post: "Post";
    readonly Profile: "Profile";
    readonly Skills: "Skills";
    readonly Episode: "Episode";
    readonly News: "News";
    readonly CareerHistory: "CareerHistory";
    readonly SocialLink: "SocialLink";
    readonly AdminUser: "AdminUser";
    readonly ContentChange: "ContentChange";
    readonly SavedToken: "SavedToken";
    readonly GalleryPhoto: "GalleryPhoto";
    readonly Agenda: "Agenda";
    readonly OnboardingTour: "OnboardingTour";
    readonly OnboardingStep: "OnboardingStep";
    readonly OnboardingProgress: "OnboardingProgress";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const CategoryScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
};
export type CategoryScalarFieldEnum = (typeof CategoryScalarFieldEnum)[keyof typeof CategoryScalarFieldEnum];
export declare const PostScalarFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly slug: "slug";
    readonly excerpt: "excerpt";
    readonly content: "content";
    readonly capa_url: "capa_url";
    readonly published_at: "published_at";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
    readonly category_id: "category_id";
};
export type PostScalarFieldEnum = (typeof PostScalarFieldEnum)[keyof typeof PostScalarFieldEnum];
export declare const ProfileScalarFieldEnum: {
    readonly id: "id";
    readonly tagline: "tagline";
    readonly title: "title";
    readonly quote: "quote";
    readonly bio: "bio";
    readonly bio_description: "bio_description";
    readonly location: "location";
    readonly experience_years: "experience_years";
    readonly photo_url: "photo_url";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
};
export type ProfileScalarFieldEnum = (typeof ProfileScalarFieldEnum)[keyof typeof ProfileScalarFieldEnum];
export declare const SkillsScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly percentage: "percentage";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
};
export type SkillsScalarFieldEnum = (typeof SkillsScalarFieldEnum)[keyof typeof SkillsScalarFieldEnum];
export declare const EpisodeScalarFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly description: "description";
    readonly duration: "duration";
    readonly published_at: "published_at";
    readonly capa: "capa";
    readonly thumbnail_url: "thumbnail_url";
    readonly external_link: "external_link";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
};
export type EpisodeScalarFieldEnum = (typeof EpisodeScalarFieldEnum)[keyof typeof EpisodeScalarFieldEnum];
export declare const NewsScalarFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly source_name: "source_name";
    readonly description: "description";
    readonly published_at: "published_at";
    readonly thumbnail_url: "thumbnail_url";
    readonly capa: "capa";
    readonly external_link: "external_link";
    readonly category: "category";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
};
export type NewsScalarFieldEnum = (typeof NewsScalarFieldEnum)[keyof typeof NewsScalarFieldEnum];
export declare const CareerHistoryScalarFieldEnum: {
    readonly id: "id";
    readonly role: "role";
    readonly company: "company";
    readonly period: "period";
    readonly description: "description";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
};
export type CareerHistoryScalarFieldEnum = (typeof CareerHistoryScalarFieldEnum)[keyof typeof CareerHistoryScalarFieldEnum];
export declare const SocialLinkScalarFieldEnum: {
    readonly id: "id";
    readonly platform: "platform";
    readonly profile_url: "profile_url";
    readonly icon_name: "icon_name";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
};
export type SocialLinkScalarFieldEnum = (typeof SocialLinkScalarFieldEnum)[keyof typeof SocialLinkScalarFieldEnum];
export declare const AdminUserScalarFieldEnum: {
    readonly id: "id";
    readonly email: "email";
    readonly name: "name";
    readonly role: "role";
    readonly password: "password";
    readonly google_id: "google_id";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
    readonly active: "active";
};
export type AdminUserScalarFieldEnum = (typeof AdminUserScalarFieldEnum)[keyof typeof AdminUserScalarFieldEnum];
export declare const ContentChangeScalarFieldEnum: {
    readonly id: "id";
    readonly resource: "resource";
    readonly operation: "operation";
    readonly target_id: "target_id";
    readonly payload: "payload";
    readonly submitted_by: "submitted_by";
    readonly submitted_at: "submitted_at";
    readonly target_updated_at: "target_updated_at";
    readonly status: "status";
    readonly reviewed_by: "reviewed_by";
    readonly reviewed_at: "reviewed_at";
    readonly review_note: "review_note";
};
export type ContentChangeScalarFieldEnum = (typeof ContentChangeScalarFieldEnum)[keyof typeof ContentChangeScalarFieldEnum];
export declare const SavedTokenScalarFieldEnum: {
    readonly id: "id";
    readonly user_id: "user_id";
    readonly expiresAt: "expiresAt";
    readonly token: "token";
    readonly purpose: "purpose";
    readonly usedAt: "usedAt";
    readonly attempts: "attempts";
};
export type SavedTokenScalarFieldEnum = (typeof SavedTokenScalarFieldEnum)[keyof typeof SavedTokenScalarFieldEnum];
export declare const GalleryPhotoScalarFieldEnum: {
    readonly id: "id";
    readonly slot: "slot";
    readonly image_url: "image_url";
    readonly position: "position";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
};
export type GalleryPhotoScalarFieldEnum = (typeof GalleryPhotoScalarFieldEnum)[keyof typeof GalleryPhotoScalarFieldEnum];
export declare const AgendaScalarFieldEnum: {
    readonly id: "id";
    readonly data: "data";
    readonly evento: "evento";
    readonly tipo: "tipo";
    readonly descricao: "descricao";
    readonly local: "local";
    readonly status: "status";
    readonly link: "link";
    readonly imagem: "imagem";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
};
export type AgendaScalarFieldEnum = (typeof AgendaScalarFieldEnum)[keyof typeof AgendaScalarFieldEnum];
export declare const OnboardingTourScalarFieldEnum: {
    readonly id: "id";
    readonly key: "key";
    readonly version: "version";
    readonly title: "title";
    readonly description: "description";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
};
export type OnboardingTourScalarFieldEnum = (typeof OnboardingTourScalarFieldEnum)[keyof typeof OnboardingTourScalarFieldEnum];
export declare const OnboardingStepScalarFieldEnum: {
    readonly id: "id";
    readonly tourId: "tourId";
    readonly key: "key";
    readonly order: "order";
    readonly target: "target";
    readonly title: "title";
    readonly description: "description";
    readonly side: "side";
    readonly config: "config";
};
export type OnboardingStepScalarFieldEnum = (typeof OnboardingStepScalarFieldEnum)[keyof typeof OnboardingStepScalarFieldEnum];
export declare const OnboardingProgressScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly tourId: "tourId";
    readonly currentStepKey: "currentStepKey";
    readonly status: "status";
    readonly startedAt: "startedAt";
    readonly completedAt: "completedAt";
    readonly updatedAt: "updatedAt";
};
export type OnboardingProgressScalarFieldEnum = (typeof OnboardingProgressScalarFieldEnum)[keyof typeof OnboardingProgressScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const JsonNullValueInput: {
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
    readonly AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
