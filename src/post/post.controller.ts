import { Controller, Get } from '@nestjs/common';
import { PostService } from './post.service';
import { ProductService } from 'src/product/product.service';

@Controller('post')
export class PostController {
    constructor( private postService: PostService, private productService: ProductService) {}
    @Get()
    index() {
    //    return `${this.postService.getPost()} ${this.productService.getProduct()}`;
    }

}
