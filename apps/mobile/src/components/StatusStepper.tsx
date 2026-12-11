import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ColorTokens, radius, STATUS_STEPS, StatusKey, statusIndex } from '@mivtuvnov/shared';
import { useThemedStyles } from '../theme/ThemeProvider';

// Linha do tempo: Pendente → Em Análise → Em Fiscalização → Resolvida
export default function StatusStepper({ status }: { status: StatusKey }) {
  const { styles } = useThemedStyles(makeStyles);
  const current = statusIndex(status);
  return (
    <View style={styles.row} accessibilityLabel={`Estado: ${STATUS_STEPS[current]?.label}`}>
      {STATUS_STEPS.map((s, i) => {
        const done = i <= current;
        return (
          <View key={s.key} style={styles.step}>
            <View style={styles.dotRow}>
              <View style={[styles.line, i === 0 && styles.hidden, i <= current && styles.lineDone]} />
              <View style={[styles.dot, done && styles.dotDone, i === current && styles.dotCurrent]} />
              <View style={[styles.line, i === STATUS_STEPS.length - 1 && styles.hidden, i < current && styles.lineDone]} />
            </View>
            <Text style={[styles.label, i === current && styles.labelCurrent]}>{s.label}</Text>
          </View>
        );
      })}
    </View>
  );
}

const makeStyles = (c: ColorTokens) =>
  StyleSheet.create({
    row: { flexDirection: 'row' },
    step: { flex: 1, alignItems: 'center' },
    dotRow: { flexDirection: 'row', alignItems: 'center', width: '100%' },
    line: { flex: 1, height: 3, backgroundColor: c.border },
    lineDone: { backgroundColor: c.primary },
    hidden: { opacity: 0 },
    dot: { width: 14, height: 14, borderRadius: radius.pill, backgroundColor: c.border },
    dotDone: { backgroundColor: c.primary },
    dotCurrent: { width: 20, height: 20, borderWidth: 3, borderColor: c.card, elevation: 2 },
    label: { fontSize: 11, color: c.textMuted, textAlign: 'center', marginTop: 6 },
    labelCurrent: { color: c.text, fontWeight: '700' },
  });
