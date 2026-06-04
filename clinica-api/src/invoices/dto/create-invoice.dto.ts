export class CreateInvoiceDto {
    patientId: string;
    serviceId: string;
    amount: number;       // Valor final (pode ser diferente do valor padrão do serviço se houver desconto)
    status?: string;      // PENDING ou PAID (Opcional, pois o banco assume PENDING por padrão)
  }