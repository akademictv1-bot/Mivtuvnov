import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import AppHeader from '../../src/components/AppHeader';
import Button from '../../src/components/Button';
import LocationPicker from '../../src/components/LocationPicker';
import { useReport } from '../../src/state/ReportContext';
import { colors, spacing } from '../../src/theme';

// O Mapa serve para indicar o local do sinistro. O local fica guardado
// e já aparece preenchido no formulário da denúncia.
export default function Mapa() {
  const router = useRouter();
  const { draft, setDraft } = useReport();

  return (
    <View style={styles.flex}>
      <AppHeader />
      <View style={styles.body}>
        <Text style={styles.hint}>Toque no mapa para indicar onde aconteceu o sinistro.</Text>
        <LocationPicker value={draft.coords} onChange={(c) => setDraft({ coords: c })} />
        <Button
          title="Denunciar neste local"
          variant="cta"
          icon="megaphone-outline"
          disabled={!draft.coords}
          onPress={() => router.push('/denuncia/nova')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  body: { flex: 1, padding: spacing.lg, gap: spacing.md },
  hint: { fontSize: 14, color: colors.textMuted },
});
