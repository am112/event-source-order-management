import { Worker, Job } from 'bullmq';
import { redisConnection } from 'src/config/redis.config';
import type { Product } from '../entities/product.entity';
import { QUEUES } from 'src/queues/queue.constants';

export function startProductCreatedWorker() {
  const worker = new Worker(
    QUEUES.PRODUCT_CREATED,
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
