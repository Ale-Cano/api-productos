import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Habilitar validaciones globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remover propiedades no incluidas en el DTO
      forbidNonWhitelisted: true, // Lanzar error si hay propiedades no permitidas
    })
  );
  
  await app.listen(3000);
  console.log('🚀 API ejecutándose en http://localhost:3000');
}
bootstrap();