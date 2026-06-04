import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateServiceDto } from './dto/create-service.dto';

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateServiceDto) {
    // Busca o último código cadastrado
    const lastService = await this.prisma.service.findMany({
      orderBy: { code: 'desc' },
      take: 1
    });

    const lastCode = lastService.length > 0 ? parseInt(lastService[0].code) : 0;
    const nextCode = (lastCode + 1).toString().padStart(3, '0');

    return this.prisma.service.create({
      data: {
        name: data.name,
        price: Number(data.price),
        duration: Number(data.duration),
        code: nextCode,
        description: data.description || "",
      },
    });
  }

  async findAll() {
    return this.prisma.service.findMany({ orderBy: { code: 'asc' } });
  }

  async findOne(id: string) {
    return this.prisma.service.findUnique({
      where: { id },
    });
  }

  async update(id: string, data: any) {
    return this.prisma.service.update({
      where: { id },
      data: {
        name: data.name,
        price: data.price ? Number(data.price) : undefined,
        duration: data.duration ? Number(data.duration) : undefined,
        description: data.description,
      },
    });
  }

  async remove(id: string) {
    return this.prisma.service.delete({ where: { id } });
  }
}