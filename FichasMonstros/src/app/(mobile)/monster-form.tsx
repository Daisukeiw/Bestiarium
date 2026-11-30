import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import {   Image, ScrollView, StyleSheet, Text, View, KeyboardAvoidingView, Platform, } from 'react-native';
import { showAlert } from '@/components/alert/showAlert';
import { Field } from '@/components/bestiary/Field';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { ABILITIES, ACTION_KINDS } from '@/constants/monsterOptions';
import { Colors } from '@/constants/colors';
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
  const form = useMonsterForm();

  const { setValues } = form;
  useEffect(() => {
    if (monster) {
      const { id: _id, owner: _owner, createdAt: _createdAt, ...input } = monster;
      setValues(input);
    }
  }, [monster, setValues]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (!result.canceled) form.setField('imagePath', saveImage(user!, result.assets[0].uri));
  };

  const save = async () => {
    try {
      const savedId = await saveMonster(user!, form.values, monsterId);
      router.replace({ pathname: '/monster-details', params: { id: String(savedId) } });
    } catch (e) {
      showAlert('Erro ao salvar', e instanceof Error ? e.message : undefined);
    }
  };

  const { values } = form;
  const num = (text: string) => Number(text.replace(/\D/g, '')) || 0;

  return (
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
      {values.imagePath && <Image source={{ uri: values.imagePath }} style={styles.image} />}
      <PrimaryButton title={values.imagePath ? 'Trocar imagem' : 'Escolher imagem'} variant="outline" onPress={pickImage} />

      <Field label="Nome" value={values.name} onChangeText={(t) => form.setField('name', t)} />
      <Field label="Tipo (ex.: Dragão, Morto-vivo)" value={values.type} onChangeText={(t) => form.setField('type', t)} />
      <Field label="Tamanho" value={values.size} onChangeText={(t) => form.setField('size', t)} />
      <Field label="Tendência" value={values.alignment} onChangeText={(t) => form.setField('alignment', t)} />
      <Field label="Nível de desafio" value={values.challengeRating} onChangeText={(t) => form.setField('challengeRating', t)} />
      <Field label="Classe de Armadura" value={String(values.armorClass)} keyboardType="numeric" onChangeText={(t) => form.setField('armorClass', num(t))} />
      <Field label="Pontos de Vida" value={String(values.hitPoints)} keyboardType="numeric" onChangeText={(t) => form.setField('hitPoints', num(t))} />
      <Field label="Deslocamento" value={values.speed} onChangeText={(t) => form.setField('speed', t)} />

      <Text style={styles.section}>Atributos</Text>
      <View style={styles.abilities}>
        {ABILITIES.map(({ key, label }) => (
          <View key={key} style={{ width: '30%' }}>
            <Field label={label} value={String(values.abilities[key])} keyboardType="numeric" onChangeText={(t) => form.setAbility(key, num(t))} />
          </View>
        ))}
      </View>

      <Text style={styles.section}>Traços e ações</Text>
      {values.actions.map((action, i) => (
        <View key={i} style={styles.action}>
          <View style={styles.kinds}>
            {ACTION_KINDS.map(({ kind, label }) => (
              <Text key={kind} onPress={() => form.updateAction(i, { kind })} style={[styles.kind, action.kind === kind && styles.kindOn]}>{label}</Text>
            ))}
          </View>
          <Field label="Nome" value={action.name} onChangeText={(t) => form.updateAction(i, { name: t })} />
          <Field label="Descrição" value={action.description} multiline onChangeText={(t) => form.updateAction(i, { description: t })} />
          <PrimaryButton title="Remover" variant="danger" onPress={() => form.removeAction(i)} />
        </View>
      ))}
      <PrimaryButton title="Adicionar traço/ação" variant="outline" onPress={form.addAction} />

      <PrimaryButton title="Salvar ficha" disabled={!form.isValid} onPress={save} />
    </ScrollView>
  </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, flexGrow: 1, },
  image: { width: '100%', height: 200, borderRadius: 10, marginBottom: 10 },
  section: { color: Colors.accent, fontWeight: '700', fontSize: 18, marginVertical: 10 },
  abilities: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  action: { borderColor: Colors.border, borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 12 },
  kinds: { flexDirection: 'row', gap: 6, marginBottom: 10, flexWrap: 'wrap' },
  kind: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, color: Colors.ink, overflow: 'hidden' },
  kindOn: { backgroundColor: Colors.accent, color: Colors.accentText, borderColor: Colors.accent },
});
