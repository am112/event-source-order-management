import { Product } from '../entities/product.entity';

export class ProductDto {
  id: number;
  name: string;
  price: number;
  description?: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(product: Product) {
    this.id = product.id;
    this.name = product.name;
    this.price = product.priceDecimal;
    this.description = product.description;
    this.createdAt = product.createdAt;
    this.updatedAt = product.updatedAt;
  }
}
