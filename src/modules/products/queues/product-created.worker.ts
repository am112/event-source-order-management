import { Worker, Job } from 'bullmq';
import { redisConnection } from 'src/config/redis.config';
import type { Product } from '../entities/product.entity';

export function startProductCreatedWorker() {
  const worker = new Worker(
    'productCreatedNotification',
    async (job: Job<Product>) => {
      await job.log('Processing product...');
      console.log(
        `Notify user: Product created -> ${job.data.name} (#${job.data.id})`,
      );
      // send email / push / SMS
    },
    { connection: redisConnection },
  );

  worker.on('failed', (job, err) =>
    console.error(`Job #${job?.id} failed`, err),
  );
  worker.on('completed', (job) => console.log(`Job #${job.id} completed`));

  return worker;
}
