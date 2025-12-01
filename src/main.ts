import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './filter/all-exception-filter';
import { urlencoded, json } from 'body-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(json({ limit: '50mb' }));
  app.use(urlencoded({ limit: '50mb', extended: true }));
  app.useGlobalPipes(new ValidationPipe({ whitelist: false }));
  // включим свою обработку всех не обработанных исключений
  const { httpAdapter } = app.get(HttpAdapterHost);
  app.useGlobalFilters(new AllExceptionsFilter(httpAdapter));

  app.enableCors({
    credentials: true,
    origin: true,
  });

  SwaggerModule.setup(
    '/docs',
    app,
    SwaggerModule.createDocument(
      app,
      new DocumentBuilder()
        .setTitle('Мини-API “платежей” на NestJS')
        .setDescription('Описание сервисов для работы')
        .setVersion('1.0')
        .build(),
    ),
    {
      swaggerOptions: {
        docExpansion: 'none',
        operationsSorter: 'alpha',
        tagsSorter: 'alpha',
        displayRequestDuration: true,
      },
    },
  );

  await app.listen(process.env.PORT ?? 3000);

  Logger.log(`Запустили http сервер на порту ${process.env.PORT || 3000}`);
}
bootstrap();
