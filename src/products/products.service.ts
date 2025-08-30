import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  private products: Product[] = [];
  private currentId = 1;

  create(createProductDto: CreateProductDto): Product {
    const newProduct = {
      id: this.currentId++,
      name: createProductDto.name,
      description: createProductDto.description,
      price: createProductDto.price,
      stock: createProductDto.stock,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Product;
    
    this.products.push(newProduct);
    return newProduct;
  }

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find(p => p.id === id);
    
    if (!product) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    
    return product;
  }

  update(id: number, updateProductDto: UpdateProductDto): Product {
    const index = this.products.findIndex(p => p.id === id);
    
    if (index === -1) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    
    const updatedProduct = {
      ...this.products[index],
      name: updateProductDto.name ?? this.products[index].name,
      description: updateProductDto.description ?? this.products[index].description,
      price: updateProductDto.price ?? this.products[index].price,
      stock: updateProductDto.stock ?? this.products[index].stock,
      updatedAt: new Date(),
    } as Product;
    
    this.products[index] = updatedProduct;
    return updatedProduct;
  }

  remove(id: number): { message: string } {
    const index = this.products.findIndex(p => p.id === id);
    
    if (index === -1) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    
    this.products.splice(index, 1);
    return { message: `Producto con ID ${id} eliminado correctamente` };
  }
}