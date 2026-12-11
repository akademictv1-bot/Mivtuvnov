import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ColorTokens, radius, spacing } from '@mivtuvnov/shared';
import AppHeader from '../../src/components/AppHeader';
import MenuSheet from '../../src/components/MenuSheet';
import { CATEGORIES } from '../../src/data/categories';
import { useReports } from '../../src/state/ReportsProvider';
import { useThemedStyles } from '../../src/theme/ThemeProvider';

export default function Home() {
  const router = useRouter();
  const { styles, colors } = useThemedStyles(makeStyles);
  const { reports, store } = useReports();
  const [menuOpen, setMenuOpen] = useState(false);
  const pendentes = reports.filter((r) => r.status !== 'resolvida').length;

  const start = (category?: (typeof CATEGORIES)[number]['key']) => {
    // Não apaga o rascunho: quem sai a meio retoma onde ficou. O rascunho só é limpo ao enviar.
    // Categoria já escolhida no cartão: salta para o passo 2.
    if (category) store.setDraft({ category, step: 2 });
    router.push('/denuncia/nova');
  };

  return (
    <View style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content}>
        <AppHeader greeting="Olá, Cidadão" tall onMenu={() => setMenuOpen(true)} />

        <View style={styles.body}>
          <Pressable onPress={() => start()} style={({ pressed }) => [styles.cta, pressed && { opacity: 0.85 }]} accessibilityRole="button">
            <Ionicons name="warning" size={34} color={colors.ctaText} />
            <View style={styles.divider} />
            <Text style={styles.ctaText}>Fazer Denúncia</Text>
          </Pressable>

          <View style={styles.row}>
            <View style={styles.stat}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>{reports.length}</Text>
              <Text style={styles.statLabel}>Minhas Denúncias</Text>
              <Ionicons name="clipboard-outline" size={26} color={colors.text} />
            </View>
            <View style={styles.stat}>
              <Text style={[styles.statNumber, { color: colors.warning }]}>{pendentes}</Text>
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
              <Pressable key={c.key} style={({ pressed }) => [styles.catCard, pressed && { opacity: 0.85 }]} onPress={() => start(c.key)} accessibilityRole="button" accessibilityLabel={c.label}>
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
      <MenuSheet visible={menuOpen} onClose={() => setMenuOpen(false)} />
    </View>
  );
}

const makeStyles = (c: ColorTokens) =>
  StyleSheet.create({
    flex: { flex: 1, backgroundColor: c.background },
    content: { paddingBottom: spacing.xxl },
    body: { paddingHorizontal: spacing.lg, gap: spacing.lg, marginTop: -28 },
    cta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.lg, minHeight: 76, backgroundColor: c.cta, borderRadius: radius.lg, elevation: 4, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
    divider: { width: 1.5, height: 36, backgroundColor: c.ctaText, opacity: 0.6 },
    ctaText: { fontSize: 22, fontWeight: '700', color: c.ctaText },
    row: { flexDirection: 'row', gap: spacing.md },
    stat: { flex: 1, alignItems: 'center', gap: spacing.xs, backgroundColor: c.card, borderRadius: radius.lg, paddingVertical: spacing.lg, elevation: 1 },
    statNumber: { fontSize: 44, fontWeight: '800' },
    statLabel: { fontSize: 15, fontWeight: '600', color: c.text },
    titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    titleLine: { flex: 1, height: 1, backgroundColor: c.border },
    title: { fontSize: 18, fontWeight: '700', color: c.primary },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
    catCard: { width: '47.8%', backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, elevation: 1, gap: spacing.sm },
    catImage: { width: '100%', height: 100 },
    catFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
    catLabel: { flex: 1, fontSize: 14, fontWeight: '700', color: c.text },
    arrow: { width: 32, height: 32, borderRadius: radius.pill, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' },
  });
