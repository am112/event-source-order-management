import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { startProductCreatedWorker } from './modules/products/queues/product-created.worker';

async function bootstrap() {
  await NestFactory.createApplicationContext(AppModule);

  // start all workers
  startProductCreatedWorker();

  console.log('All dev workers started...');
}
bootstrap();
