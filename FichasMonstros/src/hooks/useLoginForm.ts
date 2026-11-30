import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export function useLoginForm() {
  const { signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (): Promise<boolean> => {
    if (!username.trim() || !password) {
      setError('Informe usuário e senha.');
      return false;
    }
    setLoading(true);
    setError('');
    try {
      await signIn(username.trim(), password);
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao entrar.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { username, setUsername, password, setPassword, loading, error, submit };
}
