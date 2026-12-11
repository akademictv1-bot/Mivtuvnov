import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { ColorTokens, radius, spacing } from '@mivtuvnov/shared';
import AppHeader from '../../src/components/AppHeader';
import Button from '../../src/components/Button';
import StatusStepper from '../../src/components/StatusStepper';
import { useReports } from '../../src/state/ReportsProvider';
import { useThemedStyles } from '../../src/theme/ThemeProvider';

// Passo 4 de 4. Com internet: código + timeline. Sem internet: "Guardada no telefone" e o código aparece
// sozinho quando a fila sincronizar (este ecrã actualiza-se em directo).
export default function Confirmacao() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { styles, colors } = useThemedStyles(makeStyles);
  const { reports, online } = useReports();
  const [copied, setCopied] = useState(false);
  const r = reports.find((x) => x.localUuid === id);
  const code = r?.trackingCode ?? null;

  return (
    <View style={styles.flex}>
      <AppHeader />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.stepLabel}>Passo 4 de 4</Text>
        {code ? (
          <>
            <View style={styles.center}>
              <Ionicons name="checkmark-circle" size={72} color={colors.success} />
              <Text style={styles.title}>Denúncia submetida com sucesso</Text>
              <Text style={styles.warn}>Guarda este código</Text>
              <Text style={styles.sub}>É a única forma de acompanhar a tua denúncia.</Text>
            </View>
            <View style={styles.codeBox}><Text style={styles.code} selectable>{code}</Text></View>
            <Button title={copied ? 'Código copiado' : 'Copiar código'} variant="outline" icon="copy-outline" onPress={async () => { await Clipboard.setStringAsync(code); setCopied(true); }} />
            <View style={styles.card}><StatusStepper status={r!.status} /></View>
            {__DEV__ && <Text style={styles.note}>Código de teste. O definitivo será gerado no servidor.</Text>}
          </>
        ) : r?.sync === 'failed' ? (
          <View style={styles.center}>
            <Ionicons name="alert-circle" size={72} color={colors.error} />
            <Text style={styles.title}>Não foi possível enviar</Text>
            <Text style={styles.sub}>{r.error ?? 'A denúncia continua guardada no telefone.'}</Text>
          </View>
        ) : (
          <View style={styles.center}>
            <Ionicons name="cloud-offline" size={72} color={colors.warning} />
            <Text style={styles.title}>Guardada no telefone</Text>
            <Text style={styles.sub}>
              {online
                ? 'A enviar... o código vai aparecer aqui dentro de instantes.'
                : 'Vamos enviar automaticamente quando houver internet. O código aparece depois de enviada. Podes fechar a app.'}
            </Text>
          </View>
        )}

        <Button title="Ver Os meus códigos" onPress={() => router.replace('/codigos')} />
        <Button title="Voltar ao início" variant="outline" onPress={() => router.replace('/')} />
      </ScrollView>
    </View>
  );
}

const makeStyles = (c: ColorTokens) =>
  StyleSheet.create({
    flex: { flex: 1, backgroundColor: c.background },
    content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
    stepLabel: { fontSize: 13, fontWeight: '600', color: c.textMuted },
    center: { alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm },
    title: { fontSize: 22, fontWeight: '700', color: c.text, textAlign: 'center' },
    warn: { fontSize: 18, fontWeight: '800', color: c.primary },
    sub: { fontSize: 14, color: c.textMuted, textAlign: 'center', lineHeight: 20 },
    codeBox: { backgroundColor: c.card, borderRadius: radius.lg, borderWidth: 1.5, borderColor: c.primary, padding: spacing.xl, alignItems: 'center' },
    code: { fontSize: 22, fontWeight: '700', color: c.primary, letterSpacing: 1 },
    card: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.lg },
    note: { fontSize: 12, color: c.textMuted, textAlign: 'center' },
  });
