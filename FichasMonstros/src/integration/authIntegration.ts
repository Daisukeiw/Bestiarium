import { apiClient } from './apiClient';

export type RegisterData = { username: string; password: string; email: string; cep: string };

export const createUser = (data: RegisterData) => apiClient.post('/fatec/login/v1/create', data);

// O servidor devolve o cookie de sessão. No celular o sistema guarda; na web o navegador guarda.
export const authenticate = (username: string, password: string) =>
  apiClient.post('/fatec/login/v1/auth', { username, password });
