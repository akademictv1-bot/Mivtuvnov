import React, { useState } from 'react';
import { Keyboard, Pressable, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ColorTokens, isValidTrackingCode, MOCK_TRACKING_CODE_YEAR, normalizeTrackingCode, radius, spacing } from '@mivtuvnov/shared';
import AppHeader from '../../src/components/AppHeader';
import ReportCard from '../../src/components/ReportCard';
import { backend } from '../../src/lib/backend';
import { useReports } from '../../src/state/ReportsProvider';
import { useThemedStyles } from '../../src/theme/ThemeProvider';

export default function OsMeusCodigos() {
  const router = useRouter();
  const { styles, colors } = useThemedStyles(makeStyles);
  const { reports, store, online } = useReports();
  const [query, setQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const search = () => {
    const code = normalizeTrackingCode(query);
    if (!isValidTrackingCode(code)) {
      setError(`Código inválido. O formato é MVT-${MOCK_TRACKING_CODE_YEAR}-XXXXXX.`);
      return;
    }
    setError(null);
    Keyboard.dismiss();
    router.push({ pathname: '/codigo/[ref]', params: { ref: code } });
  };

  const refresh = async () => {
    setRefreshing(true);
    await store.sync();
    setRefreshing(false);
  };

  return (
    <View style={styles.flex}>
      <AppHeader />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} colors={[colors.primary]} />}
      >
        <Text style={styles.title}>Os meus códigos</Text>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            value={query}
            onChangeText={(t) => { setQuery(t); setError(null); }}
            placeholder={`Pesquisar código MVT-${MOCK_TRACKING_CODE_YEAR}-XXXXXX`}
            placeholderTextColor={colors.textMuted}
            autoCapitalize="characters"
            autoCorrect={false}
            returnKeyType="search"
            onSubmitEditing={search}
          />
          <Pressable style={styles.searchBtn} onPress={search} accessibilityRole="button" accessibilityLabel="Pesquisar">
            <Ionicons name="search" size={22} color="#FFFFFF" />
          </Pressable>
        </View>
        {error && <Text style={styles.error}>{error}</Text>}

        {reports.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="document-text-outline" size={48} color={colors.textMuted} />
            <Text style={styles.emptyText}>Ainda não fizeste nenhuma denúncia.</Text>
          </View>
        ) : (
          reports.map((r) => (
            <ReportCard
              key={r.localUuid}
              report={r}
              onPress={() => router.push({ pathname: '/codigo/[ref]', params: { ref: r.trackingCode ?? r.localUuid } })}
              // Só em desenvolvimento: simula o staff EDM a avançar o estado (em produção vem do servidor).
              onLongPress={__DEV__ && r.trackingCode && 'demoAdvanceStatus' in backend
                ? async () => { await (backend as any).demoAdvanceStatus(r.trackingCode); await store.refreshStatuses(); }
                : undefined}
            />
          ))
        )}
        {!online && reports.length > 0 && <Text style={styles.hint}>Offline: a mostrar o que está guardado no telefone.</Text>}
        {__DEV__ && reports.some((r) => r.trackingCode) && (
          <Text style={styles.hint}>Demonstração: mantém um cartão premido para avançar o estado.</Text>
        )}
      </ScrollView>
    </View>
  );
}

const makeStyles = (c: ColorTokens) =>
  StyleSheet.create({
    flex: { flex: 1, backgroundColor: c.background },
    content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl },
    title: { fontSize: 24, fontWeight: '700', color: c.text },
    searchRow: { flexDirection: 'row', gap: spacing.sm },
    input: { flex: 1, minHeight: 48, backgroundColor: c.card, borderRadius: radius.pill, paddingHorizontal: spacing.lg, color: c.text, fontSize: 14, borderWidth: 1, borderColor: c.border },
    searchBtn: { width: 48, height: 48, borderRadius: radius.pill, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' },
    error: { color: c.error, fontSize: 13 },
    empty: { alignItems: 'center', gap: spacing.md, marginTop: spacing.xxl },
    emptyText: { fontSize: 14, color: c.textMuted },
    hint: { fontSize: 12, color: c.textMuted, textAlign: 'center' },
  });
