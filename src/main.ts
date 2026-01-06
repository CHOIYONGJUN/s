import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from 'dotenv';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
config()

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true
  });

  app.enableShutdownHooks();
  app.setGlobalPrefix('api/v1')

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true
    })
  )


  const swaggerConfig = new DocumentBuilder()
      .setTitle('탐정월드 API')
      .setDescription('탐정월드 서비스의 백엔드 API 명세서입니다.')
      .setVersion('v1.0')
      .addServer('http://localhost:3000', 'Local (HTTP)')
      .addBearerAuth(
        {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: '로그인 후 발급받은 Access Token',
        },
        'access-token',
      )
      .build()


  const docuemnt = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, docuemnt, {
    swaggerOptions: {
      docExpansion: 'list',
      displayRequestDuration: true,
      filter: true,
      showExtensions: false
    }
  });

  await app.listen(process.env.PORT ?? 3000);

}

bootstrap();
