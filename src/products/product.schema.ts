import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema({
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: (doc, ret) => {
      // Tampilkan productId (angka) sebagai "id" utama di response
      ret.id = ret.productId;
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class Product {
  // ✅ Auto-increment ID: akan diisi otomatis oleh mongoose-sequence
  @Prop({ unique: true })
  productId: number;

  @Prop({
    required: [true, 'Nama produk wajib diisi'],
    trim: true,
    minlength: [2, 'Nama produk minimal 2 karakter'],
    maxlength: [100, 'Nama produk maksimal 100 karakter'],
  })
  name: string;

  @Prop({
    required: [true, 'Harga produk wajib diisi'],
    min: [0, 'Harga tidak boleh negatif'],
    type: Number,
  })
  price: number;

  @Prop({
    trim: true,
    maxlength: [500, 'Deskripsi maksimal 500 karakter'],
    default: '',
  })
  description: string;

  @Prop({
    trim: true,
    default: 'Uncategorized',
  })
  category: string;

  @Prop({
    default: 0,
    min: [0, 'Stok tidak boleh negatif'],
    type: Number,
  })
  stock: number;

  @Prop({
    default: true,
    type: Boolean,
  })
  isAvailable: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}

export const ProductSchema = SchemaFactory.createForClass(Product);

// Index untuk pencarian
ProductSchema.index({ name: 'text', description: 'text' });
ProductSchema.index({ category: 1 });
ProductSchema.index({ isAvailable: 1 });
