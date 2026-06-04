import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async create(data: { date: string; patientId: string; serviceId: string; notes?: string }) {
    return this.prisma.appointment.create({
      data: {
        date: new Date(data.date),
        patientId: data.patientId,
        serviceId: data.serviceId,
        notes: data.notes,
      },
    });
  }

  async findAll() {
    return this.prisma.appointment.findMany({
      include: {
        patient: true,
        service: true,
      },
      orderBy: { date: 'asc' }
    });
  }

  async remove(id: string) {
    return this.prisma.appointment.delete({ where: { id } });
  }
}