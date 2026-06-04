export class CreateAppointmentDto {
    patientId: string;
    serviceId: string;
    date: string; // Vem do input datetime-local
    notes?: string;
  }