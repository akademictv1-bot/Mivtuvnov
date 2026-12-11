import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import {
  categoryLabel, CategoryKey, ColorTokens, radius, ReportStatusView, spacing, STATUS_STEPS, StatusKey, statusIndex, TimelineEntry,
} from '@mivtuvnov/shared';
import AppHeader from '../../src/components/AppHeader';
import Button from '../../src/components/Button';
import StatusStepper from '../../src/components/StatusStepper';
import { useReports } from '../../src/state/ReportsProvider';
import { useThemedStyles } from '../../src/theme/ThemeProvider';

type View_ = { code: string | null; category: CategoryKey; status: StatusKey; createdAt: string; timeline: TimelineEntry[]; local: 'pending' | 'failed' | null; error?: string };

const fmt = (iso: string) => new Date(iso).toLocaleString('pt-PT', { dateStyle: 'short', timeStyle: 'short' });

// Detalhe/timeline. `ref` = código MVT-… ou localUuid (denúncia ainda por sincronizar).
// Para um código que não é do telefone, só aparece estado + timeline (nunca descrição, fotos ou localização).
export default function Detalhe() {
  const router = useRouter();
  const { ref } = useLocalSearchParams<{ ref: string }>();
  const { styles, colors } = useThemedStyles(makeStyles);
  const { store, online, reports } = useReports();
  const [remote, setRemote] = useState<ReportStatusView | null>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'notfound' | 'offline'>('idle');
  const [copied, setCopied] = useState(false);

  const local = reports.find((r) => r.localUuid === ref || r.trackingCode === ref);

  useEffect(() => {
    if (local || !ref) return;
    if (!online) { setState('offline'); return; }
    setState('loading');
    store.lookup(ref).then((v) => { setRemote(v); setState(v ? 'idle' : 'notfound'); }).catch(() => setState('offline'));
  }, [ref, local, online, store]);

  const v: View_ | null = local
    ? { code: local.trackingCode, category: local.category, status: local.status, createdAt: local.createdAt, timeline: local.timeline, local: local.sync === 'synced' ? null : local.sync, error: local.error }
    : remote
      ? { code: remote.trackingCode, category: remote.category, status: remote.status, createdAt: remote.createdAt, timeline: remote.timeline, local: null }
      : null;

  const dateOf = (key: StatusKey, createdAt: string, timeline: TimelineEntry[]) =>
    key === 'pendente' ? createdAt : timeline.find((t) => t.toStatus === key)?.createdAt;

  return (
    <View style={styles.flex}>
      <AppHeader onBack={() => (router.canGoBack() ? router.back() : router.replace('/codigos'))} />
      <ScrollView contentContainerStyle={styles.content}>
        {state === 'loading' && <ActivityIndicator color={colors.primary} size="large" style={{ marginTop: spacing.xxl }} />}
        {state === 'notfound' && <Msg icon="search-outline" text="Código não encontrado. Confirma se está correcto." />}
        {state === 'offline' && <Msg icon="cloud-offline-outline" text="Sem internet. Liga-te para consultar este código." />}

        {v && (
          <>
            <Text style={styles.title}>{categoryLabel(v.category)}</Text>
            {v.code ? (
              <View style={styles.codeBox}>
                <Text style={styles.code} selectable>{v.code}</Text>
              </View>
            ) : (
              <View style={styles.localBox}>
                <Ionicons name={v.local === 'failed' ? 'alert-circle-outline' : 'cloud-offline-outline'} size={22} color={v.local === 'failed' ? colors.error : colors.warning} />
                <Text style={styles.localText}>
                  {v.local === 'failed'
                    ? v.error ?? 'Não foi possível enviar esta denúncia.'
                    : 'Guardada no telefone. Vai ser enviada quando houver internet e o código aparece a seguir.'}
                </Text>
              </View>
            )}
            {v.code && (
              <Button title={copied ? 'Código copiado' : 'Copiar código'} variant="outline" onPress={async () => { await Clipboard.setStringAsync(v.code!); setCopied(true); }} />
            )}

            {v.code && (
              <View style={styles.card}>
                <StatusStepper status={v.status} />
                <View style={styles.history}>
                  {STATUS_STEPS.filter((s) => statusIndex(s.key) <= statusIndex(v.status)).map((s) => (
                    <View key={s.key} style={styles.histRow}>
                      <Ionicons name="checkmark-circle" size={18} color={colors.primary} />
                      <Text style={styles.histLabel}>{s.label}</Text>
                      <Text style={styles.histDate}>{(() => { const d = dateOf(s.key, v.createdAt, v.timeline); return d ? fmt(d) : ''; })()}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );

  function Msg({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
    return (
      <View style={styles.msg}>
        <Ionicons name={icon} size={48} color={colors.textMuted} />
        <Text style={styles.msgText}>{text}</Text>
      </View>
    );
  }
}

const makeStyles = (c: ColorTokens) =>
  StyleSheet.create({
    flex: { flex: 1, backgroundColor: c.background },
    content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
    title: { fontSize: 22, fontWeight: '700', color: c.text },
    codeBox: { backgroundColor: c.card, borderRadius: radius.lg, borderWidth: 1.5, borderColor: c.primary, padding: spacing.xl, alignItems: 'center' },
    code: { fontSize: 22, fontWeight: '700', color: c.primary, letterSpacing: 1 },
    localBox: { flexDirection: 'row', gap: spacing.md, alignItems: 'center', backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.lg },
    localText: { flex: 1, fontSize: 14, color: c.text, lineHeight: 20 },
    card: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.lg },
    history: { gap: spacing.sm },
    histRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    histLabel: { flex: 1, fontSize: 14, fontWeight: '600', color: c.text },
    histDate: { fontSize: 12, color: c.textMuted },
    msg: { alignItems: 'center', gap: spacing.md, marginTop: spacing.xxl },
    msgText: { fontSize: 15, color: c.textMuted, textAlign: 'center' },
  });
