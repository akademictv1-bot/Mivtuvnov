import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ColorTokens, ContentBlock, spacing } from '@mivtuvnov/shared';
import { useTheme, useThemedStyles } from '../theme/ThemeProvider';
import AppHeader from './AppHeader';

type Props = { title: string; updatedAt?: string | null; blocks: ContentBlock[]; showLogo?: boolean };

// Ecrã simples de texto (Sobre nós, Termos, Privacidade). O conteúdo vem de @mivtuvnov/shared.
export default function LegalScreen({ title, updatedAt, blocks, showLogo }: Props) {
  const router = useRouter();
  const { mode } = useTheme();
  const { styles } = useThemedStyles(makeStyles);
  const logo = mode === 'dark'
    ? require('../../../../assets/logo-fundo-preto.png')
    : require('../../../../assets/logo-fundo-branco.jpg');

  return (
    <View style={styles.flex}>
      <AppHeader onBack={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
      <ScrollView contentContainerStyle={styles.content}>
        {showLogo && <Image source={logo} style={styles.logo} resizeMode="contain" accessibilityLabel="Logo MivTuvNov" />}
        <Text style={styles.title} accessibilityRole="header">{title}</Text>
        {updatedAt ? <Text style={styles.updated}>Última actualização: {updatedAt}</Text> : null}
        {blocks.map((b, i) => {
          if (b.kind === 'heading') return <Text key={i} style={b.level === 2 ? styles.h2 : styles.h3} accessibilityRole="header">{b.text}</Text>;
          if (b.kind === 'paragraph') return <Text key={i} style={styles.p}>{b.text}</Text>;
          return (
            <View key={i} style={styles.list}>
              {b.items.map((it, j) => (
                <View key={j} style={styles.li}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.liText}>{it}</Text>
                </View>
              ))}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const makeStyles = (c: ColorTokens) =>
  StyleSheet.create({
    flex: { flex: 1, backgroundColor: c.background },
    content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl * 2 },
    logo: { width: '100%', height: 150 },
    title: { fontSize: 22, fontWeight: '700', color: c.text },
    updated: { fontSize: 12, color: c.textMuted },
    h2: { fontSize: 17, fontWeight: '700', color: c.primary, marginTop: spacing.md },
    h3: { fontSize: 15, fontWeight: '700', color: c.text, marginTop: spacing.sm },
    p: { fontSize: 14, lineHeight: 21, color: c.text },
    list: { gap: spacing.xs },
    li: { flexDirection: 'row', gap: spacing.sm, paddingRight: spacing.md },
    bullet: { fontSize: 14, lineHeight: 21, color: c.primary },
    liText: { flex: 1, fontSize: 14, lineHeight: 21, color: c.text },
  });
