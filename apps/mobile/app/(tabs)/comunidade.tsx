import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ColorTokens, spacing } from '@mivtuvnov/shared';
import AppHeader from '../../src/components/AppHeader';
import { useReports } from '../../src/state/ReportsProvider';
import { useThemedStyles } from '../../src/theme/ThemeProvider';

// TODO(supabase): feed Notícias/Dicas (community_posts_public, paginado) + escrever post (vai para moderação).
export default function Comunidade() {
  const { styles, colors } = useThemedStyles(makeStyles);
  const { online } = useReports();

  return (
    <View style={styles.flex}>
      <AppHeader />
      <View style={styles.center}>
        <Ionicons name={online ? 'construct-outline' : 'cloud-offline-outline'} size={56} color={colors.textMuted} />
        <Text style={styles.title}>Comunidade</Text>
        <Text style={styles.text}>
          {online
            ? 'Secção em desenvolvimento. Fica atento.'
            : 'Parece que estás offline. Liga-te à internet para acompanhar as novidades da comunidade.'}
        </Text>
      </View>
    </View>
  );
}

const makeStyles = (c: ColorTokens) =>
  StyleSheet.create({
    flex: { flex: 1, backgroundColor: c.background },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, gap: spacing.md },
    title: { fontSize: 22, fontWeight: '700', color: c.text },
    text: { fontSize: 15, color: c.textMuted, textAlign: 'center', lineHeight: 22 },
  });
