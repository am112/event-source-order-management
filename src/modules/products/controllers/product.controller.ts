import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ProductService } from '../services/product.service';
import { ProductDto } from '../dto/product.dto';
import { Product } from '../entities/product.entity';
import { CreateProductDto } from '../dto/create-product.dto';
import { UpdateProductDto } from '../dto/update-product.dto';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get('/')
  async index(): Promise<ProductDto[]> {
    const products = await this.productService.findAll();
    return products.map((product: Product) => new ProductDto(product));
  }

  @Get('/:id')
  async show(@Param('id') id: number): Promise<ProductDto> {
    const product = await this.productService.findOne(id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return new ProductDto(product);
  }

  @Post('/')
  async create(@Body() product: CreateProductDto): Promise<ProductDto> {
    const createdProduct = await this.productService.create(product);
    return new ProductDto(createdProduct);
  }

  @Put('/:id')
  async update(
    @Param('id') id: number,
    @Body() product: UpdateProductDto,
  ): Promise<ProductDto> {
    const updatedProduct = await this.productService.update(id, product);
    if (!updatedProduct) {
      throw new NotFoundException('Product not found');
    }
    return new ProductDto(updatedProduct);
  }

  @Delete('/:id')
  async delete(@Param('id') id: number): Promise<void> {
    await this.productService.delete(id);
  }
}
