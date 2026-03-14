import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { UserModule } from 'src/user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from 'src/entities/product';

@Module({
  imports: [TypeOrmModule.forFeature([Product]), UserModule], // import Product entity và UserModule để sử dụng UserService
  controllers: [ProductController],
  providers: [ProductService],
  exports: [ProductService] // cho các module khác sử dụng ProductService
})
export class ProductModule {}
