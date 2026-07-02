import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global Validation Pipe untuk class-validator
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,           // Hapus properti yang tidak ada di DTO
      forbidNonWhitelisted: true, // Lempar error jika ada properti ekstra
      transform: true,            // Auto-transform payload ke tipe DTO
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global Exception Filter untuk format error yang konsisten
  app.useGlobalFilters(new HttpExceptionFilter());

  // Enable CORS
  app.enableCors();

  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📦 Products API ready at: http://localhost:${port}/products`);
}

bootstrap();
