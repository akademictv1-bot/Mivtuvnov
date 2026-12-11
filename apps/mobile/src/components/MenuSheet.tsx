import React from 'react';
import { Modal, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ColorTokens, radius, spacing } from '@mivtuvnov/shared';
import { useTheme, useThemedStyles } from '../theme/ThemeProvider';

type Props = { visible: boolean; onClose: () => void };

// Menu pop-up do ícone ☰ da Home: Tema, Sobre nós, Termos de Uso, Política de Privacidade.
export default function MenuSheet({ visible, onClose }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { mode, toggle } = useTheme();
  const { styles, colors } = useThemedStyles(makeStyles);

  const go = (path: '/sobre' | '/termos' | '/privacidade') => {
    onClose();
    router.push(path);
  };

  const Item = ({ icon, label, onPress }: { icon: keyof typeof Ionicons.glyphMap; label: string; onPress: () => void }) => (
    <Pressable style={styles.item} onPress={onPress} accessibilityRole="button">
      <Ionicons name={icon} size={22} color={colors.primary} />
      <Text style={styles.label}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={[styles.panel, { marginTop: insets.top + 56 }]} onPress={() => {}}>
          <View style={styles.item}>
            <Ionicons name={mode === 'dark' ? 'moon' : 'sunny'} size={22} color={colors.primary} />
            <Text style={styles.label}>Tema escuro</Text>
            <Switch
              value={mode === 'dark'}
              onValueChange={toggle}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
              accessibilityLabel="Alternar tema escuro"
            />
          </View>
          <View style={styles.sep} />
          <Item icon="information-circle-outline" label="Sobre nós" onPress={() => go('/sobre')} />
          <View style={styles.sep} />
          <Item icon="document-text-outline" label="Termos de Uso" onPress={() => go('/termos')} />
          <View style={styles.sep} />
          <Item icon="shield-checkmark-outline" label="Política de Privacidade" onPress={() => go('/privacidade')} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const makeStyles = (c: ColorTokens) =>
  StyleSheet.create({
    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' },
    panel: {
      marginLeft: spacing.lg, width: 290, backgroundColor: c.card, borderRadius: radius.lg,
      paddingVertical: spacing.sm, elevation: 8, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 12, shadowOffset: { width: 0, height: 6 },
    },
    item: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, minHeight: 52 },
    label: { flex: 1, fontSize: 15, fontWeight: '600', color: c.text },
    sep: { height: 1, backgroundColor: c.border, marginHorizontal: spacing.lg },
  });
