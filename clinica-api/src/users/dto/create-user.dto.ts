export class CreateUserDto {
    name: string;
    email: string;
    password: string;
    role?: string; // Opcional, pois o banco assume "RECEPTIONIST" por padrão
  }