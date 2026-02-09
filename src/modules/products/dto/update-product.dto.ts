import { IsOptional, IsNumber, Min } from 'class-validator';

export class UpdateProductDto {
  @IsOptional()
  name: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  price: number; // decimal in dollars

  @IsOptional()
  description?: string;
}
