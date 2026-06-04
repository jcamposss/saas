import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';

@Injectable()
export class InvoicesService {
  constructor(private prisma: PrismaService) {}

  create(createInvoiceDto: CreateInvoiceDto) {
    return this.prisma.invoice.create({
      data: createInvoiceDto,
    });
  }

  findAll() {
    return this.prisma.invoice.findMany({
      include: {
        patient: true, // Traz os dados do paciente junto com a cobrança
        service: true, // Traz os dados do serviço junto
      },
    });
  }

  findOne(id: string) {
    return this.prisma.invoice.findUnique({
      where: { id },
      include: {
        patient: true,
        service: true,
      },
    });
  }

  update(id: string, updateData: Partial<CreateInvoiceDto>) {
    return this.prisma.invoice.update({
      where: { id },
      data: updateData,
    });
  }

  remove(id: string) {
    return this.prisma.invoice.delete({
      where: { id },
    });
  }
}