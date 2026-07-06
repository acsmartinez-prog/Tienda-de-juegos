import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Producto {

    @PrimaryGeneratedColumn()
    id!: number;

    @ApiProperty()
    @Column({ nullable: true })
    nombre!: string;

    @ApiProperty()
    @Column('decimal', { nullable: true })
    precio!: number;

    @ApiProperty()
    @Column({ nullable: true })
    cantidad!: number;

    @ApiProperty()
    @Column({ nullable: true })
    imagen!: string;

    @ApiProperty()
    @Column({ nullable: true })
    categoria!: string;

    @ApiProperty()
    @Column({ nullable: true })
    plataforma!: string;

    @ApiProperty()
    @Column({ nullable: true })
    desarrollador!: string;

    @ApiProperty()
    @Column({ nullable: true })
    fechaLanzamiento!: string;

    @ApiProperty()
    @Column({ nullable: true })
    descripcion!: string;
}