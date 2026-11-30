import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export function useRegisterForm() {
  const { signUp } = useAuth();
  const [values, setValues] = useState({ username: '', password: '', email: '', cep: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const setField = (field: keyof typeof values, value: string) =>
    setValues((prev) => ({ ...prev, [field]: value }));

  const submit = async (): Promise<boolean> => {
    if (Object.values(values).some((v) => !v.trim())) {
      setError('Preencha todos os campos.');
      return false;
    }
    setLoading(true);
    setError('');
    try {
      await signUp(values);
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao cadastrar.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { values, setField, loading, error, submit };
}
