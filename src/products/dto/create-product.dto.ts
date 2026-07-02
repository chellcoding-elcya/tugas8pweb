import {
  IsString,
  IsNumber,
  IsBoolean,
  IsOptional,
  Min,
  MinLength,
  MaxLength,
  IsNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @IsNotEmpty({ message: 'Nama produk tidak boleh kosong' })
  @IsString({ message: 'Nama produk harus berupa string' })
  @MinLength(2, { message: 'Nama produk minimal 2 karakter' })
  @MaxLength(100, { message: 'Nama produk maksimal 100 karakter' })
  name: string;

  @IsNotEmpty({ message: 'Harga tidak boleh kosong' })
  @IsNumber({}, { message: 'Harga harus berupa angka' })
  @Min(0, { message: 'Harga tidak boleh negatif' })
  @Type(() => Number)
  price: number;

  @IsOptional()
  @IsString({ message: 'Deskripsi harus berupa string' })
  @MaxLength(500, { message: 'Deskripsi maksimal 500 karakter' })
  description?: string;

  @IsOptional()
  @IsString({ message: 'Kategori harus berupa string' })
  category?: string;

  @IsOptional()
  @IsNumber({}, { message: 'Stok harus berupa angka' })
  @Min(0, { message: 'Stok tidak boleh negatif' })
  @Type(() => Number)
  stock?: number;

  @IsOptional()
  @IsBoolean({ message: 'isAvailable harus berupa boolean' })
  isAvailable?: boolean;
}
