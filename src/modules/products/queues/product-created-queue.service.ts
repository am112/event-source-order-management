import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import type { Queue } from 'bullmq';
import type { Product } from '../entities/product.entity';
import { QUEUES } from 'src/queues/queue.constants';

@Injectable()
export class ProductCreatedQueueService {
  private readonly logger = new Logger(ProductCreatedQueueService.name);

  constructor(
    @InjectQueue(QUEUES.PRODUCT_CREATED) private readonly queue: Queue,
  ) {}

  async enqueue(product: Product) {
    this.logger.log(`Enqueueing product: ${product.name} (#${product.id})`);
    await this.queue.add('productCreated', product, {
      attempts: 3,
      backoff: { type: 'exponential', delay: 5000 },
    });
  }
}
