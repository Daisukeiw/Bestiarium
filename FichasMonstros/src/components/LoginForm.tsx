import { Link, router } from 'expo-router';
import { Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import { Field } from '@/components/bestiary/Field';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { useLoginForm } from '@/hooks/useLoginForm';

export function LoginForm() {
  const form = useLoginForm();
  return (
    <View>
      <Field label="Usuário" value={form.username} onChangeText={form.setUsername} autoCapitalize="none" />
      <Field label="Senha" value={form.password} onChangeText={form.setPassword} secureTextEntry />
      {form.error !== '' && <Text style={{ color: Colors.danger, marginBottom: 10 }}>{form.error}</Text>}
      <PrimaryButton
        title="Entrar"
        loading={form.loading}
        onPress={async () => {
          if (await form.submit()) router.replace('/');
        }}
      />
      <Link href="/register" style={{ color: Colors.accent, textAlign: 'center' }}>Criar conta</Link>
    </View>
  );
}
