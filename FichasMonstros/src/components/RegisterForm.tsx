import { Link, router } from 'expo-router';
import { Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import { Field } from '@/components/bestiary/Field';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { showAlert } from '@/components/alert/showAlert';
import { useRegisterForm } from '@/hooks/useRegisterForm';

export function RegisterForm() {
  const form = useRegisterForm();
  return (
    <View>
      <Field label="Usuário" value={form.values.username} onChangeText={(t) => form.setField('username', t)} autoCapitalize="none" />
      <Field label="Senha" value={form.values.password} onChangeText={(t) => form.setField('password', t)} secureTextEntry />
      <Field label="E-mail" value={form.values.email} onChangeText={(t) => form.setField('email', t)} autoCapitalize="none" keyboardType="email-address" />
      <Field label="CEP" value={form.values.cep} onChangeText={(t) => form.setField('cep', t)} keyboardType="numbers-and-punctuation" />
      {form.error !== '' && <Text style={{ color: Colors.danger, marginBottom: 10 }}>{form.error}</Text>}
      <PrimaryButton
        title="Cadastrar"
        loading={form.loading}
        onPress={async () => {
          if (await form.submit()) {
            showAlert('Conta criada', 'Agora é só entrar.');
            router.replace('/login');
          }
        }}
      />
      <Link href="/login" style={{ color: Colors.accent, textAlign: 'center' }}>Já tenho conta</Link>
    </View>
  );
}
