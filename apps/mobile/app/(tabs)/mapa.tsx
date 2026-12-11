import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ColorTokens, spacing } from '@mivtuvnov/shared';
import AppHeader from '../../src/components/AppHeader';
import Button from '../../src/components/Button';
import LocationPicker from '../../src/components/LocationPicker';
import { useReports } from '../../src/state/ReportsProvider';
import { useThemedStyles } from '../../src/theme/ThemeProvider';

// O Mapa serve para indicar o local do sinistro; o local fica guardado e já aparece no passo 2.
export default function Mapa() {
  const router = useRouter();
  const { styles } = useThemedStyles(makeStyles);
  const { draft, store } = useReports();

  return (
    <View style={styles.flex}>
      <AppHeader />
      <View style={styles.body}>
        <Text style={styles.hint}>Toca no mapa para indicar onde aconteceu o sinistro.</Text>
        <LocationPicker value={draft.coords} onChange={(c) => store.setDraft({ coords: c })} />
        <Button
          title="Denunciar neste local"
          variant="cta"
          icon="megaphone-outline"
          disabled={!draft.coords}
          onPress={() => {
            store.setDraft({ step: draft.category ? 2 : 1 });
            router.push('/denuncia/nova');
          }}
        />
      </View>
    </View>
  );
}

const makeStyles = (c: ColorTokens) =>
  StyleSheet.create({
    flex: { flex: 1, backgroundColor: c.background },
    body: { flex: 1, padding: spacing.lg, gap: spacing.md },
    hint: { fontSize: 14, color: c.textMuted },
  });
