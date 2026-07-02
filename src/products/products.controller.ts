import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // ========================================================
  // POST /products
  // Menambah produk baru
  // ========================================================
  @Post()
  @HttpCode(HttpStatus.CREATED) // Return 201 Created
  async create(@Body() createProductDto: CreateProductDto) {
    const product = await this.productsService.create(createProductDto);
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Produk berhasil ditambahkan',
      data: product,
    };
  }

  // ========================================================
  // GET /products/search?q=keyword
  // PENTING: Harus SEBELUM /products/:id agar NestJS tidak
  // mengira "search" adalah sebuah ID parameter!
  // ========================================================
  @Get('search')
  async search(@Query('q') keyword: string) {
    const products = await this.productsService.search(keyword);
    return {
      statusCode: HttpStatus.OK,
      message: `Hasil pencarian untuk keyword: "${keyword}"`,
      total: products.length,
      data: products,
    };
  }

  // ========================================================
  // GET /products
  // Mendapatkan semua produk
  // ========================================================
  @Get()
  async findAll() {
    const products = await this.productsService.findAll();
    return {
      statusCode: HttpStatus.OK,
      message: 'Berhasil mendapatkan semua produk',
      total: products.length,
      data: products,
    };
  }

  // ========================================================
  // GET /products/:id
  // Mendapatkan produk berdasarkan ID
  // ========================================================
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const product = await this.productsService.findOne(id);
    return {
      statusCode: HttpStatus.OK,
      message: 'Berhasil mendapatkan produk',
      data: product,
    };
  }

  // ========================================================
  // PUT /products/:id
  // Mengupdate produk berdasarkan ID
  // ========================================================
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    const product = await this.productsService.update(id, updateProductDto);
    return {
      statusCode: HttpStatus.OK,
      message: 'Produk berhasil diupdate',
      data: product,
    };
  }

  // ========================================================
  // DELETE /products/:id
  // Menghapus produk berdasarkan ID
  // ========================================================
  @Delete(':id')
  async remove(@Param('id') id: string) {
    const result = await this.productsService.remove(id);
    return {
      statusCode: HttpStatus.OK,
      message: result.message,
      data: result.deletedProduct,
    };
  }
}
