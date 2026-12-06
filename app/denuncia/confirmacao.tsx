import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import AppHeader from '../../src/components/AppHeader';
import Button from '../../src/components/Button';
import { colors, radius, spacing } from '../../src/theme';

export default function Confirmacao() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!code) return;
    await Clipboard.setStringAsync(code);
    setCopied(true);
  };

  return (
    <View style={styles.flex}>
      <AppHeader />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.center}>
          <Ionicons name="checkmark-circle" size={72} color={colors.success} />
          <Text style={styles.title}>Obrigado pela sua denúncia!</Text>
          <Text style={styles.sub}>
            Acompanhe o progresso na secção "Denúncias". Guarde o código abaixo: é a única forma de
            identificar a sua denúncia.
          </Text>
        </View>

        <View style={styles.codeBox}>
          <Text style={styles.code}>{code}</Text>
        </View>
        <Button title={copied ? 'Código copiado' : 'Copiar código'} variant="outline" onPress={copy} />

        <Text style={styles.note}>Código de teste. O definitivo será gerado no servidor.</Text>

        <Button title="Ver as minhas denúncias" onPress={() => router.replace('/denuncias')} />
        <Button title="Voltar ao início" variant="outline" onPress={() => router.replace('/')} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  center: { alignItems: 'center', gap: spacing.sm, marginTop: spacing.lg },
  title: { fontSize: 24, fontWeight: '700', color: colors.text, textAlign: 'center' },
  sub: { fontSize: 14, color: colors.textMuted, textAlign: 'center' },
  codeBox: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.primary,
    padding: spacing.xl,
    alignItems: 'center',
  },
  code: { fontSize: 22, fontWeight: '700', color: colors.primary, letterSpacing: 1 },
  note: { fontSize: 12, color: colors.textMuted, textAlign: 'center' },
});
