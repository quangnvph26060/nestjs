import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { abort404 } from 'src/common/utils/helper';
import { Product } from 'src/entities/product';
import { Repository } from 'typeorm';

@Injectable()
export class ProductService {
    constructor(
        @InjectRepository(Product)
       private readonly productRepository: Repository<Product>
    ) {}

    get(){
        return this.productRepository.find();
    }
    create(productData: Partial<Product>) {
        const product = this.productRepository.create(productData);
        return this.productRepository.save(product);
    }
   async findOne(id: number) {
        const product = await this.productRepository.findOneBy({ id });
        if (!product) {
            return  abort404('Product not found');
        }
        return product;
    }
    async update(id: number, productData: Partial<Product>) {
        await this.productRepository.update(id, productData);
        return this.productRepository.findOneBy({ id });
    }
    async delete(id: number) {
        if (!await this.productRepository.findOneBy({ id })) {
            return { message: 'Product not found' };
        }
        await this.productRepository.delete(id);
        return { message: 'Product deleted successfully' };
    }
}
