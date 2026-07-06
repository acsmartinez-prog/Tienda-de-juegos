import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';

@ApiTags('productos')
@Controller('producto')
export class ProductoController {
  constructor(private productoService: ProductoService) {}

  @Get()
  funListar() {
    return this.productoService.findAll();
  }

  @Post()
  funGuardar(@Body() prod: CreateProductoDto) {
    return this.productoService.create(prod);
  }

  @Get(':id')
  funMostrar(@Param('id') id: string) {
    return this.productoService.findOne(+id);
  }

  @Put(':id')
  funModificar(@Param('id') id: string, @Body() prod: CreateProductoDto) {
    return this.productoService.update(+id, prod);
  }

  @Delete(':id')
  funEliminar(@Param('id') id: string) {
    return this.productoService.delete(+id);
  }
}