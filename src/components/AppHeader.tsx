import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing } from '../theme';

type Props = { onBack?: () => void; greeting?: string; tall?: boolean };

// TODO: trocar o logo em texto pelo logo branco do MivTuvNov quando existir o ficheiro.
function Logo() {
  return (
    <View style={styles.logo}>
      <Ionicons name="shield-checkmark" size={30} color="#FFFFFF" />
      <Text style={styles.logoText}>MivTuvNov</Text>
    </View>
  );
}

export default function AppHeader({ onBack, greeting, tall }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <LinearGradient
      colors={[colors.primary, colors.primaryDark]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.wrap, { paddingTop: insets.top + spacing.md, paddingBottom: tall ? 52 : spacing.lg }]}
    >
      {greeting ? (
        <>
          <Text style={styles.greeting}>{greeting}</Text>
          <Logo />
        </>
      ) : (
        <View style={styles.row}>
          {onBack ? (
            <Pressable onPress={onBack} hitSlop={12} style={styles.back}>
              <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
            </Pressable>
          ) : (
            <View style={styles.back} />
          )}
          <Logo />
          <View style={styles.back} />
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
    gap: spacing.sm,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(0,0,0,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: { alignSelf: 'flex-end', fontSize: 14, color: '#FFFFFF', fontWeight: '500' },
  logo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, alignSelf: 'center' },
  logoText: { fontSize: 28, fontWeight: '700', color: '#FFFFFF' },
});
