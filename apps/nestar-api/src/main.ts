import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	await app.listen(process.env.PORT_API ?? 3000);
}
bootstrap();

// socialize => telegraf
// puppeter => crowling => yani boshqa saytdan malumotni kochirib olish
