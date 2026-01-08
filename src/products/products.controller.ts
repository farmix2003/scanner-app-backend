import { Controller, Get } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('api/products')
export class ProductsController {
    constructor( private readonly productService: ProductsService ) {}


    @Get()
    findAll(){
        return this.productService.findAll()
    }

}
