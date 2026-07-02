import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './product.schema';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  // Helper: validasi bahwa id adalah angka positif
  private parseId(id: string): number {
    const num = parseInt(id, 10);
    if (isNaN(num) || num < 1) {
      throw new BadRequestException(`ID '${id}' tidak valid. ID harus berupa angka positif`);
    }
    return num;
  }

  // ==================== CREATE ====================
  async create(createProductDto: CreateProductDto): Promise<ProductDocument> {
    try {
      const newProduct = new this.productModel(createProductDto);
      return await newProduct.save();
    } catch (error) {
      if (error.code === 11000) {
        throw new BadRequestException('Produk dengan nama tersebut sudah ada');
      }
      throw new BadRequestException(`Gagal membuat produk: ${error.message}`);
    }
  }

  // ==================== READ ALL ====================
  async findAll(): Promise<ProductDocument[]> {
    return this.productModel
      .find()
      .sort({ productId: 1 }) // Urutkan dari ID terkecil
      .exec();
  }

  // ==================== READ ONE ====================
  async findOne(id: string): Promise<ProductDocument> {
    const numId = this.parseId(id);
    const product = await this.productModel.findOne({ productId: numId }).exec();

    if (!product) {
      throw new NotFoundException(`Produk dengan ID '${numId}' tidak ditemukan`);
    }

    return product;
  }

  // ==================== UPDATE ====================
  async update(id: string, updateProductDto: UpdateProductDto): Promise<ProductDocument> {
    const numId = this.parseId(id);

    if (Object.keys(updateProductDto).length === 0) {
      throw new BadRequestException('Tidak ada data yang diupdate');
    }

    try {
      const updatedProduct = await this.productModel
        .findOneAndUpdate(
          { productId: numId },
          { $set: updateProductDto },
          { new: true, runValidators: true },
        )
        .exec();

      if (!updatedProduct) {
        throw new NotFoundException(`Produk dengan ID '${numId}' tidak ditemukan`);
      }

      return updatedProduct;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new BadRequestException(`Gagal mengupdate produk: ${error.message}`);
    }
  }

  // ==================== DELETE ====================
  async remove(id: string): Promise<{ message: string; deletedProduct: any }> {
    const numId = this.parseId(id);
    const deletedProduct = await this.productModel
      .findOneAndDelete({ productId: numId })
      .lean()  // Return plain JS object, bukan Mongoose Document
      .exec();

    if (!deletedProduct) {
      throw new NotFoundException(`Produk dengan ID '${numId}' tidak ditemukan`);
    }

    return {
      message: `Produk '${deletedProduct.name}' berhasil dihapus`,
      deletedProduct,
    };
  }

  // ==================== SEARCH ====================
  async search(keyword: string): Promise<ProductDocument[]> {
    if (!keyword || keyword.trim() === '') {
      throw new BadRequestException('Keyword pencarian tidak boleh kosong');
    }

    return this.productModel
      .find({
        $or: [
          { name: { $regex: keyword, $options: 'i' } },
          { category: { $regex: keyword, $options: 'i' } },
          { description: { $regex: keyword, $options: 'i' } },
        ],
      })
      .sort({ productId: 1 })
      .exec();
  }
}
