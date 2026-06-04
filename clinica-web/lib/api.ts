import axios from 'axios';

// Cria a ponte direta com o nosso Backend NestJS
export const api = axios.create({
  baseURL: 'http://localhost:3001',
});