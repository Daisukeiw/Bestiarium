import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'outline' | 'danger';
};

export function PrimaryButton({ title, onPress, loading, disabled, variant = 'primary' }: Props) {
  const outline = variant === 'outline';
  const color = variant === 'danger' ? Colors.danger : Colors.accent;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      disabled={disabled || loading}
      style={[
        styles.button,
        outline || variant === 'danger'
          ? { borderColor: color, borderWidth: 1.5, backgroundColor: 'transparent' }
          : { backgroundColor: color },
        (disabled || loading) && { opacity: 0.5 },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={outline || variant === 'danger' ? color : Colors.accentText} />
      ) : (
        <Text style={[styles.text, { color: outline || variant === 'danger' ? color : Colors.accentText }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { borderRadius: 8, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center', marginBottom: 10 },
  text: { fontWeight: '700' },
});
