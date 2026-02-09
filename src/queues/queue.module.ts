import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { QUEUES } from './queue.constants';
import { redisConnection } from 'src/config/redis.config';
import { QUEUE_SERVICES } from './queue.service';

@Module({
  imports: [
    BullModule.forRoot({
      connection: redisConnection,
    }),
    // Register all queues centrally
    BullModule.registerQueue({ name: QUEUES.PRODUCT_CREATED }),
    BullModule.registerQueue({ name: QUEUES.EMAIL_SEND }),
  ],
  providers: [...QUEUE_SERVICES],
  exports: [...QUEUE_SERVICES, BullModule], // make queues injectable in other modules
})
export class QueueModule {}
