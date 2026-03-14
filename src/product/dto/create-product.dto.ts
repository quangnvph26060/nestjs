import { IsNotEmpty, IsNumber, IsOptional, IsString, Length } from 'class-validator';

export class ProductDto {
    @IsString()     // là chữ
    @IsNotEmpty()   // không để trống
    @Length(2, 50) // trên 2 ký tự và dưới 50 ký tự
    name!: string;

    @IsNumber()
    @IsNotEmpty()
    price!: number;

    @IsNumber()    // là số
    @IsNotEmpty()   // không để trống
    quantity!: number;

    @IsString()   // @IsOptional() // có thể để trống
    description!: string;
    
}