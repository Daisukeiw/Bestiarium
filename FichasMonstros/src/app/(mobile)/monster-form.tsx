import { router, useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { showAlert } from '@/components/alert/showAlert';
import { MonsterFormFields } from '@/components/MonsterFormFields';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { useMonster } from '@/hooks/useMonster';
import { useMonsterForm } from '@/hooks/useMonsterForm';
import { saveImage } from '@/services/fileService';
import { saveMonster } from '@/storage/monsterRepository';

// Sem parâmetro id = nova ficha; com id = edição.
export default function MonsterForm() {
  const { user } = useAuth();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const monsterId = id ? Number(id) : undefined;
  const { monster } = useMonster(user!, monsterId);
  const form = useMonsterForm(monster);

  const save = async () => {
    try {
      const savedId = await saveMonster(user!, form.values, monsterId);
      router.replace({ pathname: '/monster-details', params: { id: String(savedId) } });
    } catch (e) {
      showAlert('Erro ao salvar', e instanceof Error ? e.message : undefined);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <MonsterFormFields form={form} storeImage={(asset) => saveImage(user!, asset.uri)} />
        <PrimaryButton title="Salvar ficha" disabled={!form.isValid} onPress={save} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, flexGrow: 1 },
});
