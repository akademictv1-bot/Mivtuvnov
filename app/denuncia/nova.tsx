import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import AppHeader from '../../src/components/AppHeader';
import Button from '../../src/components/Button';
import LocationPicker from '../../src/components/LocationPicker';
import { CATEGORIES } from '../../src/data/categories';
import { useReport } from '../../src/state/ReportContext';
import { colors, radius, spacing } from '../../src/theme';

const MAX_CHARS = 500;
const MAX_PHOTOS = 5;

export default function NovaDenuncia() {
  const router = useRouter();
  const { draft, setDraft, resetDraft, submit } = useReport();
  const [menuOpen, setMenuOpen] = useState(!draft.category);

  const selected = CATEGORIES.find((c) => c.key === draft.category);
  const canSend = !!draft.category && draft.description.trim().length > 0 && !!draft.coords;

  const addFromGallery = async () => {
    const remaining = MAX_PHOTOS - draft.photos.length;
    if (remaining <= 0) return;
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: remaining,
      quality: 0.7,
    });
    if (!res.canceled) {
      setDraft({ photos: [...draft.photos, ...res.assets.map((a) => a.uri)].slice(0, MAX_PHOTOS) });
    }
  };

  const takePhoto = async () => {
    if (draft.photos.length >= MAX_PHOTOS) return;
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return;
    const res = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!res.canceled) setDraft({ photos: [...draft.photos, res.assets[0].uri] });
  };

  const removePhoto = (uri: string) => setDraft({ photos: draft.photos.filter((p) => p !== uri) });

  const send = () => {
    const code = submit();
    if (!code) return;
    resetDraft();
    router.replace({ pathname: '/denuncia/confirmacao', params: { code } });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <AppHeader onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Nova denúncia</Text>

        {/* Tipo de denúncia */}
        <View style={styles.card}>
          <Pressable style={styles.selectRow} onPress={() => setMenuOpen((o) => !o)}>
            <View style={styles.selectIcon}>
              <Ionicons name={selected?.icon ?? 'help-outline'} size={24} color={colors.ctaText} />
            </View>
            <Text style={[styles.selectText, !selected && { color: colors.textMuted }]}>
              {selected?.label ?? 'Escolha o tipo de denúncia'}
            </Text>
            <Ionicons name={menuOpen ? 'chevron-up' : 'chevron-down'} size={22} color={colors.text} />
          </Pressable>
          {menuOpen &&
            CATEGORIES.map((c) => (
              <Pressable
                key={c.key}
                style={styles.option}
                onPress={() => {
                  setDraft({ category: c.key });
                  setMenuOpen(false);
                }}
              >
                <Text style={styles.optionText}>{c.label}</Text>
                {draft.category === c.key && <Ionicons name="checkmark" size={20} color={colors.primary} />}
              </Pressable>
            ))}
        </View>

        {/* Descrição (ao tocar aqui abre o teclado) */}
        <View style={styles.card}>
          <TextInput
            style={styles.input}
            multiline
            maxLength={MAX_CHARS}
            placeholder="Descreva o incidente..."
            placeholderTextColor={colors.textMuted}
            value={draft.description}
            onChangeText={(t) => setDraft({ description: t })}
            textAlignVertical="top"
          />
          <Text style={styles.counter}>
            {draft.description.length} / {MAX_CHARS}
          </Text>
        </View>

        {/* Local */}
        <LocationPicker value={draft.coords} onChange={(c) => setDraft({ coords: c })} height={190} />
        <Text style={styles.hint}>Toque no mapa ou arraste o pino para indicar o local.</Text>

        {/* Fotos */}
        <View style={styles.card}>
          <View style={styles.photoHeader}>
            <Pressable style={styles.camera} onPress={takePhoto}>
              <Ionicons name="camera" size={34} color={colors.primary} />
            </Pressable>
            <View style={styles.flex}>
              <Text style={styles.photoTitle}>Adicionar fotos</Text>
              <Text style={styles.photoSub}>Pode adicionar até {MAX_PHOTOS} fotos</Text>
            </View>
          </View>
          <View style={styles.thumbs}>
            {draft.photos.map((uri) => (
              <View key={uri} style={styles.thumbWrap}>
                <Image source={{ uri }} style={styles.thumb} />
                <Pressable style={styles.remove} onPress={() => removePhoto(uri)} hitSlop={8}>
                  <Ionicons name="close" size={14} color="#FFFFFF" />
                </Pressable>
              </View>
            ))}
            {draft.photos.length < MAX_PHOTOS && (
              <Pressable style={styles.add} onPress={addFromGallery}>
                <Ionicons name="add" size={28} color={colors.primary} />
              </Pressable>
            )}
          </View>
        </View>

        <Button title="Denunciar" variant="cta" icon="megaphone-outline" disabled={!canSend} onPress={send} />
        {!canSend && (
          <Text style={styles.hint}>Escolha o tipo, descreva o incidente e indique o local no mapa.</Text>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const THUMB = 84;
const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl },
  title: { fontSize: 22, fontWeight: '700', color: colors.text },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, elevation: 1 },
  selectRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  selectIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.cta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectText: { flex: 1, fontSize: 17, fontWeight: '700', color: colors.text },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: spacing.sm,
  },
  optionText: { fontSize: 15, color: colors.text },
  input: { minHeight: 100, fontSize: 15, color: colors.text },
  counter: { alignSelf: 'flex-end', fontSize: 12, color: colors.textMuted },
  hint: { fontSize: 12, color: colors.textMuted, textAlign: 'center' },
  photoHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  camera: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  photoSub: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  thumbs: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md },
  thumbWrap: { width: THUMB, height: THUMB },
  thumb: { width: THUMB, height: THUMB, borderRadius: radius.md },
  remove: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 22,
    height: 22,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  add: {
    width: THUMB,
    height: THUMB,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
