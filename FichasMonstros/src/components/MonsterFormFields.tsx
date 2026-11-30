import * as ImagePicker from 'expo-image-picker';
import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import { Field } from '@/components/bestiary/Field';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { ABILITIES, ACTION_KINDS, SIZES, STAT_LINES } from '@/constants/monsterOptions';
import { Colors } from '@/constants/colors';
import type { useMonsterForm } from '@/hooks/useMonsterForm';
import { formatModifier } from '@/utils/abilityModifier';
import { proficiencyBonus } from '@/utils/monsterDetails';

type Props = {
  form: ReturnType<typeof useMonsterForm>;
  // Transforma a imagem escolhida no valor salvo em imagePath (arquivo no celular, data URI na web).
  storeImage: (asset: ImagePicker.ImagePickerAsset) => string;
};

const num = (text: string) => Number(text.replace(/\D/g, '')) || 0;

// Campos da ficha, compartilhados entre a tela do app e a do site.
export function MonsterFormFields({ form, storeImage }: Props) {
  const { values, setField } = form;
  const bonus = proficiencyBonus(values.challengeRating);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
      base64: Platform.OS === 'web', // na web a uri é um blob temporário, então guardamos o conteúdo
    });
    if (!result.canceled) setField('imagePath', storeImage(result.assets[0]));
  };

  return (
    <View>
      {values.imagePath && <Image source={{ uri: values.imagePath }} style={styles.image} />}
      <PrimaryButton title={values.imagePath ? 'Trocar imagem' : 'Escolher imagem'} variant="outline" onPress={pickImage} />
      {values.imagePath && <PrimaryButton title="Remover imagem" variant="danger" onPress={() => setField('imagePath', null)} />}

      <Text style={styles.section}>Identidade</Text>
      <Field label="Nome *" value={values.name} onChangeText={(t) => setField('name', t)} />
      <Field label="Tipo * (ex.: Dragão, Morto-vivo)" value={values.type} onChangeText={(t) => setField('type', t)} />
      <Text style={styles.label}>Tamanho</Text>
      <View style={styles.chips}>
        {SIZES.map((size) => (
          <Text
            key={size}
            onPress={() => setField('size', size)}
            accessibilityRole="button"
            accessibilityState={{ selected: values.size === size }}
            style={[styles.chip, values.size === size && styles.chipOn]}
          >
            {size}
          </Text>
        ))}
      </View>
      <Field label="Tendência" placeholder="Caótico e mau" value={values.alignment} onChangeText={(t) => setField('alignment', t)} />

      <Text style={styles.section}>Combate</Text>
      <View style={styles.row}>
        <View style={styles.col}>
          <Field label="Classe de Armadura" value={String(values.armorClass)} keyboardType="numeric" onChangeText={(t) => setField('armorClass', num(t))} />
        </View>
        <View style={styles.col}>
          <Field label="Pontos de Vida" value={String(values.hitPoints)} keyboardType="numeric" onChangeText={(t) => setField('hitPoints', num(t))} />
        </View>
      </View>
      <Field label="Dados de vida" placeholder="6d10 + 12" value={values.hitDice} onChangeText={(t) => setField('hitDice', t)} />
      <Field label="Deslocamento" placeholder="9 m, voo 18 m" value={values.speed} onChangeText={(t) => setField('speed', t)} />
      <Field
        label={bonus === null ? 'Nível de desafio' : `Nível de desafio (proficiência +${bonus})`}
        placeholder="1/2"
        value={values.challengeRating}
        onChangeText={(t) => setField('challengeRating', t)}
      />

      <Text style={styles.section}>Atributos</Text>
      <View style={styles.abilities}>
        {ABILITIES.map(({ key, label }) => (
          <View key={key} style={{ width: '30%' }}>
            <Field
              label={`${label} (${formatModifier(values.abilities[key])})`}
              value={String(values.abilities[key])}
              keyboardType="numeric"
              onChangeText={(t) => form.setAbility(key, num(t))}
            />
          </View>
        ))}
      </View>

      <Text style={styles.section}>Proficiências e defesas</Text>
      {STAT_LINES.map(({ key, label, placeholder }) => (
        <Field key={key} label={label} placeholder={placeholder} value={values[key]} onChangeText={(t) => setField(key, t)} />
      ))}

      <Text style={styles.section}>Descrição</Text>
      <Field
        label="História, aparência e táticas"
        multiline
        style={{ minHeight: 90, textAlignVertical: 'top' }}
        value={values.description}
        onChangeText={(t) => setField('description', t)}
      />

      <Text style={styles.section}>Traços e ações</Text>
      {values.actions.map((action, i) => (
        <View key={i} style={styles.action}>
          <View style={styles.chips}>
            {ACTION_KINDS.map(({ kind, label }) => (
              <Text
                key={kind}
                onPress={() => form.updateAction(i, { kind })}
                accessibilityRole="button"
                accessibilityState={{ selected: action.kind === kind }}
                style={[styles.chip, action.kind === kind && styles.chipOn]}
              >
                {label}
              </Text>
            ))}
          </View>
          <Field label="Nome" value={action.name} onChangeText={(t) => form.updateAction(i, { name: t })} />
          <Field
            label="Descrição"
            placeholder="Ataque corpo a corpo: +5 para atingir, alcance 1,5 m. Acerto: 7 (1d8 + 3) cortante."
            value={action.description}
            multiline
            onChangeText={(t) => form.updateAction(i, { description: t })}
          />
          <PrimaryButton title="Remover" variant="danger" onPress={() => form.removeAction(i)} />
        </View>
      ))}
      <PrimaryButton title="Adicionar traço/ação" variant="outline" onPress={form.addAction} />
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 200, borderRadius: 10, marginBottom: 10, resizeMode: 'cover' },
  section: { color: Colors.accent, fontWeight: '700', fontSize: 18, marginVertical: 10 },
  label: { color: Colors.ink, fontWeight: '600', marginBottom: 4 },
  row: { flexDirection: 'row', gap: 10 },
  col: { flex: 1 },
  abilities: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  action: { borderColor: Colors.border, borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 12 },
  chips: { flexDirection: 'row', gap: 6, marginBottom: 12, flexWrap: 'wrap' },
  chip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, color: Colors.ink, overflow: 'hidden' },
  chipOn: { backgroundColor: Colors.accent, color: Colors.accentText, borderColor: Colors.accent },
});
