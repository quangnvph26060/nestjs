import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
    getProduct(): string {
        return 'This is the product service';
    }
    findProductById(v: string): string {
        return `This is the product with id ${v}`;
    }
}
