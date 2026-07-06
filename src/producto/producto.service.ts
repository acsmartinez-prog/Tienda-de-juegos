import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';

@Injectable()
export class ProductoService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,
  ) {}

  async findAll(): Promise<Producto[]> {
    return await this.productoRepository.find();
  }

  async findOne(id: number): Promise<Producto | null> {
    return await this.productoRepository.findOneBy({ id });
  }

  async create(prod: CreateProductoDto) {
    const producto = this.productoRepository.create(prod);
    return await this.productoRepository.save(producto);
  }

  async update(id: number, prod: CreateProductoDto) {
    await this.productoRepository.update(id, prod);
    return await this.productoRepository.findOneBy({ id });
  }

  async delete(id: number) {
    return await this.productoRepository.delete(id);
  }
}