import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import * as AutoIncrementFactory from 'mongoose-sequence';
import { Connection } from 'mongoose';
import { getConnectionToken } from '@nestjs/mongoose';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { Product, ProductSchema } from './product.schema';

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Product.name,
        // Inject koneksi Mongoose agar bisa pakai plugin
        useFactory: async (connection: Connection) => {
          const schema = ProductSchema;

          // Inisialisasi plugin mongoose-sequence dengan koneksi aktif
          const AutoIncrement = AutoIncrementFactory(connection);

          // Pasang plugin ke schema:
          // - inc_field  : nama field yang akan di-increment
          // - id         : nama counter di collection "counters" (di MongoDB)
          // - start_seq  : angka awal (mulai dari 1)
          schema.plugin(AutoIncrement, {
            inc_field: 'productId',
            id: 'products_id_counter',
            start_seq: 1,
          });

          return schema;
        },
        inject: [getConnectionToken()],
      },
    ]),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}
