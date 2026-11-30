import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://login-p26w.onrender.com', // API de login do professor (Render, plano gratuito)
  timeout: 60000, // a 1ª requisição pode levar até 1 min enquanto o servidor "acorda"
  withCredentials: true, // na web, sem isso o navegador não guarda nem reenvia o cookie de sessão
});

// byStatus: mensagem por código HTTP, porque a API responde 403 com corpo vazio para senha errada ou dado inválido.
export function getApiErrorMessage(error: unknown, byStatus: Record<number, string> = {}): string {
  if (!axios.isAxiosError(error)) return 'Erro inesperado.';
  if (!error.response) return 'Sem conexão com o servidor.';
  const serverMessage = (error.response.data as { message?: string } | undefined)?.message;
  return serverMessage ?? byStatus[error.response.status] ?? `Erro ${error.response.status} no servidor.`;
}
