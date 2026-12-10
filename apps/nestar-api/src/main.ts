import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationMetadata } from 'class-validator/types/metadata/ValidationMetadata.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	app.useGlobalPipes(new ValidationPipe());
	await app.listen(process.env.PORT_API ?? 3000);
}
bootstrap();

// socialize => telegraf
// puppeter => crowling => yani boshqa saytdan malumotni kochirib olish
