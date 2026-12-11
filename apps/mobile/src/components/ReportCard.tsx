import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { categoryLabel, ColorTokens, LocalReport, radius, spacing } from '@mivtuvnov/shared';
import { useThemedStyles } from '../theme/ThemeProvider';
import StatusStepper from './StatusStepper';

type Props = { report: LocalReport; onPress?: () => void; onLongPress?: () => void };

export default function ReportCard({ report: r, onPress, onLongPress }: Props) {
  const { styles, colors } = useThemedStyles(makeStyles);
  return (
    <Pressable onPress={onPress} onLongPress={onLongPress} style={styles.card} accessibilityRole="button">
      <View style={styles.top}>
        <Text style={styles.cat}>{categoryLabel(r.category)}</Text>
        <Text style={styles.date}>{new Date(r.createdAt).toLocaleDateString('pt-PT')}</Text>
      </View>
      {r.trackingCode ? (
        <Text style={styles.code} selectable>{r.trackingCode}</Text>
      ) : (
        <View style={styles.local}>
          <Ionicons name={r.sync === 'failed' ? 'alert-circle-outline' : 'cloud-offline-outline'} size={18} color={r.sync === 'failed' ? colors.error : colors.warning} />
          <Text style={styles.localText}>{r.sync === 'failed' ? 'Não foi possível enviar' : 'Guardada no telefone'}</Text>
        </View>
      )}
      {r.trackingCode && <StatusStepper status={r.status} />}
    </Pressable>
  );
}

const makeStyles = (c: ColorTokens) =>
  StyleSheet.create({
    card: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md, elevation: 1 },
    top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    cat: { fontSize: 16, fontWeight: '700', color: c.text, flex: 1 },
    date: { fontSize: 12, color: c.textMuted },
    code: { fontSize: 14, fontWeight: '600', color: c.primary, letterSpacing: 0.5 },
    local: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    localText: { fontSize: 14, color: c.textMuted, fontWeight: '600' },
  });
