import React, { useEffect, useState } from 'react';
import { Alert, BackHandler, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { canContinue, ColorTokens, LIMITS, radius, spacing } from '@mivtuvnov/shared';
import AppHeader from '../../src/components/AppHeader';
import Button from '../../src/components/Button';
import LocationPicker, { GpsStatus } from '../../src/components/LocationPicker';
import { CATEGORIES } from '../../src/data/categories';
import { compressPhoto } from '../../src/lib/image';
import { useReports } from '../../src/state/ReportsProvider';
import { useThemedStyles } from '../../src/theme/ThemeProvider';

const TITLES = { 1: 'Tipo de denúncia', 2: 'Descrição e local', 3: 'Fotografias' } as const;

// Passos 1–3 (o passo 4 é a confirmação, em /denuncia/confirmacao). O rascunho é guardado no telefone em cada alteração.
export default function NovaDenuncia() {
  const router = useRouter();
  const { styles, colors } = useThemedStyles(makeStyles);
  const { draft, store } = useReports();
  const [gps, setGps] = useState<GpsStatus>('idle');
  const [busy, setBusy] = useState(false);
  const step = draft.step;

  const back = () => {
    if (step > 1) store.setDraft({ step: (step - 1) as 1 | 2 });
    else router.back();
  };

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (store.getState().draft.step > 1) {
        store.setDraft({ step: (store.getState().draft.step - 1) as 1 | 2 });
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [store]);

  const addPhotos = async (uris: { uri: string; width?: number; height?: number }[]) => {
    setBusy(true);
    try {
      const done: string[] = [];
      for (const a of uris) done.push(await compressPhoto(a.uri, a.width, a.height));
      store.setDraft({ photos: [...store.getState().draft.photos, ...done].slice(0, LIMITS.maxPhotos) });
    } finally {
      setBusy(false);
    }
  };

  const fromGallery = async () => {
    const remaining = LIMITS.maxPhotos - draft.photos.length;
    if (remaining <= 0) return;
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: true, selectionLimit: remaining, quality: 1 });
    if (!res.canceled) await addPhotos(res.assets);
  };

  const fromCamera = async () => {
    if (draft.photos.length >= LIMITS.maxPhotos) return;
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Câmara', 'Sem permissão para usar a câmara. Podes escolher fotos da galeria.');
      return;
    }
    const res = await ImagePicker.launchCameraAsync({ quality: 1 });
    if (!res.canceled) await addPhotos(res.assets);
  };

  const send = async () => {
    setBusy(true);
    const id = await store.submitDraft();
    setBusy(false);
    if (id) router.replace({ pathname: '/denuncia/confirmacao', params: { id } });
  };

  const ok = canContinue(step, draft);

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <AppHeader onBack={back} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.progress} accessibilityLabel={`Passo ${step} de 4`}>
          <Text style={styles.stepLabel}>Passo {step} de 4</Text>
          <View style={styles.bar}>
            {[1, 2, 3, 4].map((n) => <View key={n} style={[styles.seg, n <= step && styles.segOn]} />)}
          </View>
        </View>
        <Text style={styles.title}>{TITLES[step]}</Text>

        {step === 1 && (
          <View style={styles.list}>
            {CATEGORIES.map((c) => {
              const on = draft.category === c.key;
              return (
                <Pressable key={c.key} style={[styles.catRow, on && styles.catRowOn]} onPress={() => store.setDraft({ category: c.key })} accessibilityRole="radio" accessibilityState={{ selected: on }}>
                  <View style={styles.catIcon}><Ionicons name={c.icon} size={24} color={colors.ctaText} /></View>
                  <Text style={styles.catText}>{c.label}</Text>
                  <Ionicons name={on ? 'radio-button-on' : 'radio-button-off'} size={24} color={on ? colors.primary : colors.textMuted} />
                </Pressable>
              );
            })}
          </View>
        )}

        {step === 2 && (
          <>
            <View style={styles.card}>
              <TextInput
                style={styles.input}
                multiline
                maxLength={LIMITS.descriptionMaxChars}
                placeholder="Descreve o que aconteceu..."
                placeholderTextColor={colors.textMuted}
                value={draft.description}
                onChangeText={(t) => store.setDraft({ description: t })}
                textAlignVertical="top"
              />
              <Text style={styles.counter}>{draft.description.length} / {LIMITS.descriptionMaxChars}</Text>
            </View>

            <Text style={styles.gpsText}>
              {gps === 'locating' && 'A obter a tua localização...'}
              {gps === 'ok' && (draft.coords ? 'Local indicado. Podes tocar no mapa ou arrastar o pino para ajustar.' : '')}
              {(gps === 'denied' || gps === 'error') && 'Não foi possível usar o GPS. Toca no mapa ou escreve o bairro abaixo.'}
            </Text>
            <LocationPicker value={draft.coords} onChange={(c) => store.setDraft({ coords: c })} height={230} onGpsStatus={setGps} />

            {(gps === 'denied' || gps === 'error' || !draft.coords) && (
              <View style={styles.card}>
                <TextInput
                  style={styles.bairro}
                  placeholder="Bairro (ex.: nome do bairro em Chimoio)"
                  placeholderTextColor={colors.textMuted}
                  value={draft.locationText}
                  onChangeText={(t) => store.setDraft({ locationText: t })}
                  maxLength={80}
                />
              </View>
            )}
          </>
        )}

        {step === 3 && (
          <>
            <Text style={styles.sub}>{draft.photos.length} de {LIMITS.maxPhotos} fotos</Text>
            <View style={styles.btnRow}>
              <View style={styles.flex}><Button title="Tirar foto" variant="outline" icon="camera-outline" onPress={fromCamera} disabled={busy || draft.photos.length >= LIMITS.maxPhotos} /></View>
              <View style={styles.flex}><Button title="Galeria" variant="outline" icon="images-outline" onPress={fromGallery} disabled={busy || draft.photos.length >= LIMITS.maxPhotos} /></View>
            </View>
            <View style={styles.thumbs}>
              {draft.photos.map((uri) => (
                <View key={uri} style={styles.thumbWrap}>
                  <Image source={{ uri }} style={styles.thumb} />
                  <Pressable style={styles.remove} onPress={() => store.setDraft({ photos: draft.photos.filter((p) => p !== uri) })} hitSlop={8} accessibilityLabel="Remover foto">
                    <Ionicons name="close" size={14} color="#FFFFFF" />
                  </Pressable>
                </View>
              ))}
            </View>
            <Text style={styles.hint}>As fotos são opcionais. Evita fotografar rostos de pessoas.</Text>
          </>
        )}

        {step < 3 ? (
          <Button title="Continuar" onPress={() => store.setDraft({ step: (step + 1) as 2 | 3 })} disabled={!ok} />
        ) : (
          <Button title="Enviar denúncia" variant="cta" icon="megaphone-outline" onPress={send} disabled={!ok || busy} />
        )}
        {step === 2 && !ok && <Text style={styles.hint}>Descreve o incidente e indica o local (mapa ou bairro).</Text>}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const THUMB = 84;
const makeStyles = (c: ColorTokens) =>
  StyleSheet.create({
    flex: { flex: 1, backgroundColor: c.background },
    content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl },
    progress: { gap: spacing.sm },
    stepLabel: { fontSize: 13, fontWeight: '600', color: c.textMuted },
    bar: { flexDirection: 'row', gap: spacing.xs },
    seg: { flex: 1, height: 5, borderRadius: radius.pill, backgroundColor: c.border },
    segOn: { backgroundColor: c.primary },
    title: { fontSize: 22, fontWeight: '700', color: c.text },
    list: { gap: spacing.sm },
    catRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, borderWidth: 2, borderColor: 'transparent' },
    catRowOn: { borderColor: c.primary },
    catIcon: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: c.cta, alignItems: 'center', justifyContent: 'center' },
    catText: { flex: 1, fontSize: 16, fontWeight: '700', color: c.text },
    card: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, elevation: 1 },
    input: { minHeight: 110, fontSize: 15, color: c.text },
    counter: { alignSelf: 'flex-end', fontSize: 12, color: c.textMuted },
    bairro: { fontSize: 15, color: c.text, minHeight: 40 },
    gpsText: { fontSize: 13, color: c.textMuted },
    sub: { fontSize: 15, fontWeight: '600', color: c.text },
    btnRow: { flexDirection: 'row', gap: spacing.sm },
    hint: { fontSize: 12, color: c.textMuted, textAlign: 'center' },
    thumbs: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    thumbWrap: { width: THUMB, height: THUMB },
    thumb: { width: THUMB, height: THUMB, borderRadius: radius.md },
    remove: { position: 'absolute', top: 4, right: 4, width: 22, height: 22, borderRadius: radius.pill, backgroundColor: 'rgba(0,0,0,0.7)', alignItems: 'center', justifyContent: 'center' },
  });
