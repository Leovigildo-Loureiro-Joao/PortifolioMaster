"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const path_1 = require("path");
const process_1 = require("process");
const cloudinary_1 = require("./modules/uploads/cloudinary");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
    app.useStaticAssets((0, path_1.join)(process.cwd(), "uploads"), {
        prefix: "/uploads/",
    });
    const origins = (process_1.env.FRONTEND_URL ?? 'http://localhost:3000')
        .split(',')
        .map((o) => o.trim())
        .filter(Boolean);
    app.enableCors({
        origin: origins,
        credentials: true,
    });
    const config = new swagger_1.DocumentBuilder()
        .setTitle("Jaqueline API")
        .setDescription("API Portifolio Jaqueline Ngulo- Post, News, Episodes")
        .setVersion("1.0")
        .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT', in: 'header' }, 'JWT_AUTH')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup("api/docs", app, document, {
        swaggerOptions: { persistAuthorization: true },
    });
    await app.listen(Number(process_1.env.PORT) || 3333);
    const cloudinary = (0, cloudinary_1.getCloudinaryConfig)();
    common_1.Logger.log(cloudinary
        ? `Uploads no Cloudinary (cloud: ${cloudinary.cloudName}, pasta: ${cloudinary.folder})`
        : "Uploads no disco local (pasta uploads/)", "Uploads");
}
bootstrap();
//# sourceMappingURL=main.js.map