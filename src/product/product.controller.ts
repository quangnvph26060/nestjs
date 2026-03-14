import { Controller, Get, Param, Post, Body, Patch, Delete, ValidationPipe  } from '@nestjs/common';
import { ProductService } from './product.service';
import { UserService } from 'src/user/user.service';
import { ProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';


@Controller('product')
export class ProductController {
    constructor(
        private readonly productService: ProductService,
        private readonly userService: UserService
    ) {}

    @Get('users')
    getUser() {
        return this.userService.findAll();
    }

    @Get()
    index() {
        return this.productService.get();
    }

    @Get(':id')
    async findById(@Param('id') id: number) {
        return this.productService.findOne(id);
    }

    @Post()
    create(@Body(new ValidationPipe) body: ProductDto) {
        return this.productService.create(body);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body(new ValidationPipe) body: UpdateProductDto) {
        return this.productService.update(Number(id), body);
    }  
    
    @Delete(':id')
    delete(@Param('id') id: number) {
        return this.productService.delete(id);
    }   
}
