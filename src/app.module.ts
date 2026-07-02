import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    // Load environment variables secara global
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Koneksi ke MongoDB Atlas menggunakan ConfigService
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const uri = configService.get<string>('MONGODB_URI');
        console.log('🔗 Connecting to MongoDB Atlas...');
        return {
          uri,
          // Opsi koneksi yang direkomendasikan
          connectionFactory: (connection) => {
            connection.on('connected', () => {
              console.log('✅ MongoDB Atlas connected successfully!');
            });
            connection.on('error', (err) => {
              console.error('❌ MongoDB connection error:', err);
            });
            connection.on('disconnected', () => {
              console.log('⚠️  MongoDB Atlas disconnected');
            });
            return connection;
          },
        };
      },
      inject: [ConfigService],
    }),

    // Feature modules
    ProductsModule,
  ],
})
export class AppModule {}
