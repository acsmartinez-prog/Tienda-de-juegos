import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ProductoInterface } from '../interfaces/producto.interface';

export class CreateProductoDto implements ProductoInterface {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  precio!: number;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  cantidad!: number;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  imagen!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  categoria!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  plataforma!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  desarrollador!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  fechaLanzamiento!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  descripcion!: string;
}