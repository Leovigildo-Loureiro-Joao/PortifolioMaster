import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './modules/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { AdminUserModule } from './modules/admin_users/admin_users.module';
import { SocialMediaModule } from './modules/social_media/social_media.module';
import { ProfileModule } from './modules/profile/profile.module';
import { NewsModule } from './modules/news/news.module';
import { ArticlesModule } from './modules/articles/articles.module';
import { CareerHistoryModule } from './modules/career_history/career_history.module';
import { EpisodesModule } from './modules/episodes/episodes.module';
import { UploadsModule } from './modules/uploads/uploads.module';
import { SkillsModule } from './modules/skills/skills.module';
import { AgendaModule } from './modules/agenda/agenda.module';
import { GalleryModule } from './modules/gallery/gallery.module';
import { OnboardingModule } from './modules/onboarding/onboarding.module';
import { ProjectsModule } from './modules/projects/projects.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    AgendaModule,
    GalleryModule,
    OnboardingModule,
    ProjectsModule,
    AdminUserModule,
    SocialMediaModule,
    ProfileModule,
    NewsModule,
    ArticlesModule,
    CareerHistoryModule,
    SkillsModule,
    EpisodesModule,
    UploadsModule,
    PrismaModule,
  ],
})
export class AppModule {}