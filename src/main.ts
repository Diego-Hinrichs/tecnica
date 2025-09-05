import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe, Logger } from '@nestjs/common';
import { join } from 'path';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  
  // Crear instancia de la aplicación NestJS
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
  // Configurar validación global para DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Eliminar propiedades no definidas en DTOs
      forbidNonWhitelisted: true, // Rechazar propiedades no permitidas
      transform: true, // Transformar tipos automáticamente
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  
  // Habilitar CORS para requests desde el frontend
  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Servir archivos estáticos desde la carpeta public
  app.useStaticAssets(join(__dirname, '..', 'public'));

  // Configurar prefijo global para todas las rutas de API
  app.setGlobalPrefix('api', {
    exclude: ['/'] // Excluir la ruta raíz para servir archivos estáticos
  });

  const port = process.env.PORT || 3000;
  
  // Iniciar servidor en puerto especificado
  await app.listen(port);
  
  logger.log(`Servidor iniciado en http://localhost:${port}`);
  logger.log(`API disponible en http://localhost:${port}/api`);
  logger.log(`Frontend de prueba disponible en http://localhost:${port}/test-websocket.html`);
}

bootstrap();
