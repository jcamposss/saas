export class CreatePatientDto {
    name: string;
    cpf: string;
    phone: string;
    address?: string; // A interrogação significa que não é obrigatório
    notes?: string;
  }