import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
  origin: '*', // hoặc chỉ định domain FE
});

  // 🔹 Swagger config
  const config = new DocumentBuilder()
    .setTitle('API Docs')
    .setDescription('Tài liệu API cho project NestJS')
    .setVersion('1.0')
    .addBearerAuth() // nếu bạn có JWT thì để auth
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
}
bootstrap();
