import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AppHeader from '../../src/components/AppHeader';
import { CATEGORIES } from '../../src/data/categories';
import { useReport } from '../../src/state/ReportContext';
import { colors, radius, spacing } from '../../src/theme';

export default function Home() {
  const router = useRouter();
  const { submitted, resetDraft, setDraft } = useReport();
  const pendentes = submitted.filter((r) => r.status !== 'resolvida').length;

  const newReport = () => {
    resetDraft();
    router.push('/denuncia/nova');
  };

  return (
    <View style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content}>
        <AppHeader greeting="Olá, Cidadão" tall />

        <View style={styles.body}>
          <Pressable onPress={newReport} style={({ pressed }) => [styles.cta, pressed && { opacity: 0.85 }]}>
            <Ionicons name="warning" size={34} color={colors.ctaText} />
            <View style={styles.divider} />
            <Text style={styles.ctaText}>Fazer Denúncia</Text>
          </Pressable>

          <View style={styles.row}>
            <View style={styles.stat}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>{submitted.length}</Text>
              <Text style={styles.statLabel}>Minhas Denúncias</Text>
              <Ionicons name="clipboard-outline" size={26} color={colors.text} />
            </View>
            <View style={styles.stat}>
              <Text style={[styles.statNumber, { color: colors.cta }]}>{pendentes}</Text>
              <Text style={styles.statLabel}>Pendentes</Text>
              <Ionicons name="time-outline" size={26} color={colors.text} />
            </View>
          </View>

          <View style={styles.titleRow}>
            <View style={styles.titleLine} />
            <Text style={styles.title}>Tipos de Denúncia</Text>
            <View style={styles.titleLine} />
          </View>

          <View style={styles.grid}>
            {CATEGORIES.map((c) => (
              <Pressable
                key={c.key}
                style={({ pressed }) => [styles.catCard, pressed && { opacity: 0.85 }]}
                onPress={() => {
                  resetDraft();
                  setDraft({ category: c.key });
                  router.push('/denuncia/nova');
                }}
              >
                <Image source={c.image} style={styles.catImage} resizeMode="contain" />
                <View style={styles.catFooter}>
                  <Text style={styles.catLabel}>{c.label}</Text>
                  <View style={styles.arrow}>
                    <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      <Pressable style={styles.fab} onPress={newReport}>
        <Ionicons name="add" size={32} color={colors.ctaText} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 96 },
  body: { paddingHorizontal: spacing.lg, gap: spacing.lg, marginTop: -28 },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    minHeight: 76,
    backgroundColor: colors.cta,
    borderRadius: radius.lg,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  divider: { width: 1.5, height: 36, backgroundColor: colors.ctaText, opacity: 0.6 },
  ctaText: { fontSize: 22, fontWeight: '700', color: colors.ctaText },
  row: { flexDirection: 'row', gap: spacing.md },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    elevation: 1,
  },
  statNumber: { fontSize: 44, fontWeight: '800' },
  statLabel: { fontSize: 15, fontWeight: '600', color: colors.text },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  titleLine: { flex: 1, height: 1, backgroundColor: colors.border },
  title: { fontSize: 18, fontWeight: '700', color: colors.primary },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  catCard: {
    width: '47.8%',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    elevation: 1,
    gap: spacing.sm,
  },
  catImage: { width: '100%', height: 100 },
  catFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  catLabel: { flex: 1, fontSize: 14, fontWeight: '700', color: colors.text },
  arrow: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    width: 60,
    height: 60,
    borderRadius: radius.pill,
    backgroundColor: colors.cta,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});
