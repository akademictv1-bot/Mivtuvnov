import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppHeader from '../../src/components/AppHeader';
import StatusStepper from '../../src/components/StatusStepper';
import { categoryLabel } from '../../src/data/categories';
import { useReport } from '../../src/state/ReportContext';
import { colors, radius, spacing } from '../../src/theme';

export default function Denuncias() {
  const { submitted, advanceStatus } = useReport();

  return (
    <View style={styles.flex}>
      <AppHeader />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Denúncias</Text>

        {submitted.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="document-text-outline" size={48} color={colors.textMuted} />
            <Text style={styles.emptyText}>Ainda não fez nenhuma denúncia.</Text>
          </View>
        ) : (
          submitted.map((r) => (
            // Só para demonstração: manter premido avança o estado (em produção vem do servidor).
            <Pressable key={r.code} onLongPress={() => advanceStatus(r.code)} style={styles.card}>
              <View style={styles.top}>
                <Text style={styles.cat}>{categoryLabel(r.category)}</Text>
                <Text style={styles.date}>{new Date(r.createdAt).toLocaleDateString('pt-PT')}</Text>
              </View>
              <Text style={styles.code}>{r.code}</Text>
              <StatusStepper status={r.status} />
            </Pressable>
          ))
        )}

        {__DEV__ && submitted.length > 0 && (
          <Text style={styles.devHint}>Demonstração: mantenha um cartão premido para avançar o estado.</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  empty: { alignItems: 'center', gap: spacing.md, marginTop: spacing.xxl },
  emptyText: { fontSize: 14, color: colors.textMuted },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    elevation: 1,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cat: { fontSize: 16, fontWeight: '700', color: colors.text },
  date: { fontSize: 12, color: colors.textMuted },
  code: { fontSize: 14, fontWeight: '600', color: colors.primary, letterSpacing: 0.5 },
  devHint: { fontSize: 12, color: colors.textMuted, textAlign: 'center' },
});
