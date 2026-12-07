"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_module_1 = require("./modules/prisma/prisma.module");
const auth_module_1 = require("./modules/auth/auth.module");
const admin_users_module_1 = require("./modules/admin_users/admin_users.module");
const social_media_module_1 = require("./modules/social_media/social_media.module");
const profile_module_1 = require("./modules/profile/profile.module");
const news_module_1 = require("./modules/news/news.module");
const articles_module_1 = require("./modules/articles/articles.module");
const career_history_module_1 = require("./modules/career_history/career_history.module");
const episodes_module_1 = require("./modules/episodes/episodes.module");
const uploads_module_1 = require("./modules/uploads/uploads.module");
const skills_module_1 = require("./modules/skills/skills.module");
const agenda_module_1 = require("./modules/agenda/agenda.module");
const gallery_module_1 = require("./modules/gallery/gallery.module");
const onboarding_module_1 = require("./modules/onboarding/onboarding.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            auth_module_1.AuthModule,
            agenda_module_1.AgendaModule,
            gallery_module_1.GalleryModule,
            onboarding_module_1.OnboardingModule,
            admin_users_module_1.AdminUserModule,
            social_media_module_1.SocialMediaModule,
            profile_module_1.ProfileModule,
            news_module_1.NewsModule,
            articles_module_1.ArticlesModule,
            career_history_module_1.CareerHistoryModule,
            skills_module_1.SkillsModule,
            episodes_module_1.EpisodesModule,
            uploads_module_1.UploadsModule,
            prisma_module_1.PrismaModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map