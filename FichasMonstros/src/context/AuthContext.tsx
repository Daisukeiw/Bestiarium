import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { authenticate, createUser, type RegisterData } from '@/integration/authIntegration';
import { getApiErrorMessage } from '@/integration/apiClient';

const USER_KEY = '@Auth:user';

type AuthContextData = {
  user: string | null; // username: também é o "owner" das fichas
  loading: boolean;
  signIn: (username: string, password: string) => Promise<void>;
  signUp: (data: RegisterData) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextData | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // shortcut: a sessão é restaurada pelo nome salvo, sem validar o cookie no servidor; trocar se o professor indicar um endpoint de sessão.
  useEffect(() => {
    AsyncStorage.getItem(USER_KEY)
      .then(setUser)
      .finally(() => setLoading(false));
  }, []);

  // Login: a API confere usuário/senha e devolve o cookie; o username salvo vira o "dono" das fichas.
  const signIn = async (username: string, password: string) => {
    try {
      await authenticate(username, password);
    } catch (error) {
      throw new Error(getApiErrorMessage(error, { 401: 'Usuário ou senha inválidos.', 403: 'Usuário ou senha inválidos.' }));
    }
    await AsyncStorage.setItem(USER_KEY, username);
    setUser(username);
  };

  // Cadastro só cria a conta na API; o usuário entra depois pela tela de login.
  const signUp = async (data: RegisterData) => {
    try {
      await createUser(data);
    } catch (error) {
      throw new Error(getApiErrorMessage(error, { 403: 'Cadastro recusado: usuário já existe ou dados inválidos.', 409: 'Usuário já existe.' }));
    }
  };

  // A API não tem rota de logout: sair é esquecer o usuário salvo (o cookie expira sozinho em 2 min).
  const signOut = async () => {
    await AsyncStorage.removeItem(USER_KEY);
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro do AuthProvider.');
  return ctx;
}
