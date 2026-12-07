import "dotenv/config";
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from "@nestjs/common";
import { NestExpressApplication } from "@nestjs/platform-express";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { join } from "path";
import { env } from "process";
import { getCloudinaryConfig } from "./modules/uploads/cloudinary";

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))

  app.useStaticAssets(join(process.cwd(), "uploads"), {
    prefix: "/uploads/",
  });
    
  // FRONTEND_URL aceita várias origens separadas por vírgula
  // ex.: "http://localhost:3000,http://localhost:5173"
  const origins = (env.FRONTEND_URL ?? 'http://localhost:3000')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.enableCors({
    origin: origins,
    credentials: true,
  });

  // Swagger
  const config = new DocumentBuilder()
    .setTitle("Jaqueline API")
    .setDescription("API Portifolio Jaqueline Ngulo- Post, News, Episodes")
    .setVersion("1.0")
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT', in: 'header' },
      'JWT_AUTH',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api/docs", app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  await app.listen(Number(env.PORT) || 3333);

  const cloudinary = getCloudinaryConfig();
  Logger.log(
    cloudinary
      ? `Uploads no Cloudinary (cloud: ${cloudinary.cloudName}, pasta: ${cloudinary.folder})`
      : "Uploads no disco local (pasta uploads/)",
    "Uploads",
  );
}
bootstrap();
