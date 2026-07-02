import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

// PartialType membuat semua field dari CreateProductDto menjadi optional
// Sangat berguna untuk operasi PATCH/PUT partial update
export class UpdateProductDto extends PartialType(CreateProductDto) {}
