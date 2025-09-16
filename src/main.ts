import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const port = process.env.PORT ?? 4000;

  // ⚠️ IMPORTANTE: Escuchar en 0.0.0.0 para aceptar conexiones externas
  await app.listen(port, '0.0.0.0');

  const logger = new Logger('bootstrap');
  logger.log(`🚀 Servidor escuchando en http://localhost:${port}`);
}

bootstrap();


