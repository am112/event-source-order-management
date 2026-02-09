import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from '../entities/product.entity';
import { Repository } from 'typeorm';
import { CreateProductDto } from '../dto/create-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  findAll(): Promise<Product[]> {
    return this.productRepository.find();
  }

  findOne(id: number): Promise<Product | null> {
    return this.productRepository.findOneBy({ id });
  }

  create({ name, price, description }: CreateProductDto): Promise<Product> {
    const product = new Product();
    product.name = name;
    product.priceDecimal = price;
    if (description) {
      product.description = description;
    }
    return this.productRepository.save(product);
  }

  async update(id: number, product: CreateProductDto): Promise<Product | null> {
    await this.productRepository.update(id, product);
    return this.productRepository.findOneBy({ id });
  }

  async delete(id: number): Promise<void> {
    await this.productRepository.delete(id);
  }
}
