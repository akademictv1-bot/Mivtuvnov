import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colorsFor, radius, spacing } from '@mivtuvnov/shared';

type Props = { onBack?: () => void; onMenu?: () => void; greeting?: string; tall?: boolean };

// O cabeçalho é sempre verde (marca), nos dois temas.
const c = colorsFor('light');

function Logo() {
  return (
    <View style={styles.logo}>
      <Ionicons name="shield-checkmark" size={30} color="#FFFFFF" />
      <Text style={styles.logoText}>MivTuvNov</Text>
    </View>
  );
}

function RoundButton({ icon, onPress, label }: { icon: keyof typeof Ionicons.glyphMap; onPress?: () => void; label: string }) {
  if (!onPress) return <View style={styles.round} />;
  return (
    <Pressable onPress={onPress} hitSlop={12} style={styles.round} accessibilityRole="button" accessibilityLabel={label}>
      <Ionicons name={icon} size={22} color="#FFFFFF" />
    </Pressable>
  );
}

export default function AppHeader({ onBack, onMenu, greeting, tall }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <LinearGradient
      colors={[c.primary, c.primaryDark]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.wrap, { paddingTop: insets.top + spacing.md, paddingBottom: tall ? 52 : spacing.lg }]}
    >
      {greeting ? (
        <>
          <View style={styles.row}>
            <RoundButton icon="menu" onPress={onMenu} label="Abrir menu" />
            <Text style={styles.greeting}>{greeting}</Text>
          </View>
          <Logo />
        </>
      ) : (
        <View style={styles.row}>
          <RoundButton icon="chevron-back" onPress={onBack} label="Voltar" />
          <Logo />
          <View style={styles.round} />
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: spacing.lg, borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl, gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  round: { width: 40, height: 40, borderRadius: radius.pill, backgroundColor: 'rgba(0,0,0,0.15)', alignItems: 'center', justifyContent: 'center' },
  greeting: { fontSize: 14, color: '#FFFFFF', fontWeight: '500' },
  logo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, alignSelf: 'center' },
  logoText: { fontSize: 28, fontWeight: '700', color: '#FFFFFF' },
});
