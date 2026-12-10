import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { STATUS_STEPS, StatusKey, statusIndex } from '../data/status';
import { colors, radius } from '../theme';

// Linha do tempo: Enviada → Em Análise → Em Fiscalização → Resolvida
export default function StatusStepper({ status }: { status: StatusKey }) {
  const current = statusIndex(status);
  return (
    <View style={styles.row}>
      {STATUS_STEPS.map((s, i) => {
        const done = i <= current;
        return (
          <View key={s.key} style={styles.step}>
            <View style={styles.dotRow}>
              <View style={[styles.line, i === 0 && styles.hidden, i <= current && styles.lineDone]} />
              <View style={[styles.dot, done && styles.dotDone]} />
              <View
                style={[
                  styles.line,
                  i === STATUS_STEPS.length - 1 && styles.hidden,
                  i < current && styles.lineDone,
                ]}
              />
            </View>
            <Text style={[styles.label, i === current && styles.labelCurrent]}>{s.label}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  step: { flex: 1, alignItems: 'center' },
  dotRow: { flexDirection: 'row', alignItems: 'center', width: '100%' },
  line: { flex: 1, height: 3, backgroundColor: colors.border },
  lineDone: { backgroundColor: colors.primary },
  hidden: { opacity: 0 },
  dot: { width: 14, height: 14, borderRadius: radius.pill, backgroundColor: colors.border },
  dotDone: { backgroundColor: colors.primary },
  label: { fontSize: 11, color: colors.textMuted, textAlign: 'center', marginTop: 6 },
  labelCurrent: { color: colors.text, fontWeight: '700' },
});
